import React, { useEffect, useRef, useState } from 'react';
import { useMap } from 'react-leaflet';
import type { FlowData } from '../types';

interface SankeyOverlayProps {
  flows: FlowData[];
  selectedFlow: FlowData | null;
  onFlowHover?: (flow: FlowData | null) => void;
  onFlowClick?: (flow: FlowData) => void;
}

export const SankeyOverlay: React.FC<SankeyOverlayProps> = ({
  flows,
  selectedFlow,
  onFlowHover,
  onFlowClick,
}) => {
  const map = useMap();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredFlow, setHoveredFlow] = useState<FlowData | null>(null);

  useEffect(() => {
    if (!map || flows.length === 0) return;

    // Create a custom pane for the overlay
    const overlayPane = map.createPane('sankeyOverlay');
    overlayPane.style.zIndex = '400';
    overlayPane.style.pointerEvents = 'all';

    const updatePaths = () => {
      if (!svgRef.current) return;
      
      const svg = svgRef.current;
      const mapContainer = map.getContainer();
      const bounds = mapContainer.getBoundingClientRect();
      
      // Clear existing paths
      svg.innerHTML = '';
      
      // Set SVG dimensions to match map container
      svg.setAttribute('width', bounds.width.toString());
      svg.setAttribute('height', bounds.height.toString());

      // Get max flow for scaling
      const maxFlow = Math.max(...flows.map(f => f.value));

      flows.forEach((flow) => {
        // Convert lat/lng to container pixel coordinates
        const sourcePoint = map.latLngToContainerPoint([flow.source.lat, flow.source.lng]);
        const targetPoint = map.latLngToContainerPoint([flow.target.lat, flow.target.lng]);

        // Calculate control points for smooth curves
        const dx = targetPoint.x - sourcePoint.x;
        const dy = targetPoint.y - sourcePoint.y;
        
        // Create a curved path with control points
        const curvature = 0.3;
        const offsetX = -dy * curvature;
        const offsetY = dx * curvature;
        
        const controlPoint1X = sourcePoint.x + dx * 0.33 + offsetX;
        const controlPoint1Y = sourcePoint.y + dy * 0.33 + offsetY;
        const controlPoint2X = sourcePoint.x + dx * 0.67 + offsetX;
        const controlPoint2Y = sourcePoint.y + dy * 0.67 + offsetY;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        
        const pathData = `
          M ${sourcePoint.x} ${sourcePoint.y}
          C ${controlPoint1X} ${controlPoint1Y},
            ${controlPoint2X} ${controlPoint2Y},
            ${targetPoint.x} ${targetPoint.y}
        `;
        
        path.setAttribute('d', pathData);
        
        // Scale stroke width based on patient count
        const strokeWidth = Math.max(2, (flow.value / maxFlow) * 15);
        path.setAttribute('stroke-width', strokeWidth.toString());
        
        // Set colors and styles
        const isSelected = selectedFlow?.source.name === flow.source.name && 
                          selectedFlow?.target.name === flow.target.name;
        const isHovered = hoveredFlow?.source.name === flow.source.name && 
                         hoveredFlow?.target.name === flow.target.name;
        
        if (isSelected) {
          path.setAttribute('stroke', '#ff6b6b');
          path.setAttribute('opacity', '0.9');
        } else if (isHovered) {
          path.setAttribute('stroke', '#4dabf7');
          path.setAttribute('opacity', '0.8');
        } else {
          path.setAttribute('stroke', '#339af0');
          path.setAttribute('opacity', '0.5');
        }
        
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('class', 'flow-path');
        path.style.transition = 'all 0.2s ease';
        path.style.cursor = 'pointer';

        // Add hover effects
        path.addEventListener('mouseenter', () => {
          setHoveredFlow(flow);
          onFlowHover?.(flow);
        });

        path.addEventListener('mouseleave', () => {
          setHoveredFlow(null);
          onFlowHover?.(null);
        });

        path.addEventListener('click', (e) => {
          e.stopPropagation();
          onFlowClick?.(flow);
        });

        svg.appendChild(path);

        // Add animated dots to show direction
        if (isSelected || isHovered) {
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('r', '4');
          circle.setAttribute('fill', isSelected ? '#ff6b6b' : '#4dabf7');
          
          const animateMotion = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion');
          animateMotion.setAttribute('dur', '3s');
          animateMotion.setAttribute('repeatCount', 'indefinite');
          animateMotion.setAttribute('path', pathData);
          
          circle.appendChild(animateMotion);
          svg.appendChild(circle);
        }
      });
    };

    // Initial render
    updatePaths();

    // Update on map events - use 'end' events to ensure transformations are complete
    const handleUpdate = () => {
      // Small delay to ensure Leaflet has finished its internal updates
      requestAnimationFrame(updatePaths);
    };

    map.on('zoomend', handleUpdate);
    map.on('moveend', handleUpdate);
    map.on('resize', handleUpdate);
    
    // Also update during zoom/move for smoother experience
    map.on('zoom', updatePaths);
    map.on('move', updatePaths);

    return () => {
      map.off('zoomend', handleUpdate);
      map.off('moveend', handleUpdate);
      map.off('resize', handleUpdate);
      map.off('zoom', updatePaths);
      map.off('move', updatePaths);
      
      if (map.getPane('sankeyOverlay')) {
        map.getPane('sankeyOverlay')?.remove();
      }
    };
  }, [map, flows, selectedFlow, hoveredFlow, onFlowHover, onFlowClick]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 400,
      }}
    >
      <svg
        ref={svgRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'all',
        }}
      />
    </div>
  );
};
