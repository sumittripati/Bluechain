import Slider from "react-slick";
import styled from "styled-components";
import { useState, useRef, useEffect, useCallback } from "react";
import "./EnhancedCarousel.css";

const StyledSlider = styled(Slider)`
  .slick-dots { 
    bottom : -40px;
  }
  .slick-slide > div {
    margin: 0 10px;
  }
  .slick-list {
    margin: 0 -10px;
  }
  .slick-dots li {
    width: 30px;
    button {
      width: 30px;
      height: 6px;
      padding: 0;
      background: white;
      border-radius: 4px;
      &::before {
        display: none;
      }
    }
    &.slick-active {
    button {
      background: ${(props) => props.theme.colors.blue.dark};
    }
  }
  }

  .slick-vertical {
    .slick-list {
      cursor: grab;
      user-select: none;
      
      &:active {
        cursor: grabbing;
      }
    }
  }
`;

// Enhanced Custom carousel with improved click + drag functionality
const CustomCarousel = ({ style, settings, render }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const sliderRef = useRef(null);
  const isVertical = settings?.vertical;
  const dragStartRef = useRef(null);
  const velocityRef = useRef([]);
  const lastTimeRef = useRef(0);
  const lastYRef = useRef(0);
  const animationRef = useRef(null);

  const handleMouseDown = useCallback((e) => {
    if (!isVertical) return;
    
    setIsMouseDown(true);
    setIsDragging(false);
    setStartY(e.clientY);
    setStartTime(Date.now());
    
    dragStartRef.current = {
      y: e.clientY,
      time: Date.now(),
      scrollTop: e.currentTarget.scrollTop
    };
    
    velocityRef.current = [];
    lastTimeRef.current = Date.now();
    lastYRef.current = e.clientY;
    
    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
    e.preventDefault();
  }, [isVertical]);

  const handleMouseMove = useCallback((e) => {
    if (!isMouseDown || !isVertical) return;
    
    const deltaY = e.clientY - startY;
    const slickList = e.currentTarget;
    
    // Check if we should start dragging
    if (Math.abs(deltaY) > 5 && !isDragging) {
      setIsDragging(true);
    }
    
    if (isDragging) {
      // Calculate velocity for momentum
      const currentTime = Date.now();
      const timeDiff = currentTime - lastTimeRef.current;
      const distance = e.clientY - lastYRef.current;
      
      if (timeDiff > 0) {
        const velocity = distance / timeDiff;
        velocityRef.current.push(velocity);
        if (velocityRef.current.length > 5) {
          velocityRef.current.shift();
        }
      }
      
      lastTimeRef.current = currentTime;
      lastYRef.current = e.clientY;
      
      // Apply drag movement
      const newScrollTop = scrollTop - deltaY;
      slickList.scrollTop = newScrollTop;
    }
  }, [isMouseDown, isDragging, startY, isVertical]);

  const handleMouseUp = useCallback((e) => {
    if (!isMouseDown || !isVertical) return;
    
    setIsMouseDown(false);
    
    if (isDragging) {
      // Apply momentum scrolling
      const avgVelocity = velocityRef.current.reduce((a, b) => a + b, 0) / velocityRef.current.length;
      const momentum = avgVelocity * 100;
      
      const slickList = e.currentTarget;
      const targetScrollTop = slickList.scrollTop - momentum;
      
      // Smooth momentum scroll
      const startScrollTop = slickList.scrollTop;
      const distance = targetScrollTop - startScrollTop;
      const duration = Math.min(Math.abs(distance) * 0.5, 1000);
      
      let startTime = null;
      
      const animateScroll = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        slickList.scrollTop = startScrollTop + (distance * easeOut);
        
        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animateScroll);
        }
      };
      
      animationRef.current = requestAnimationFrame(animateScroll);
    }
    
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, [isMouseDown, isDragging, isVertical]);

  const handleMouseLeave = useCallback(() => {
    if (!isMouseDown || !isVertical) return;
    
    setIsMouseDown(false);
    setIsDragging(false);
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, [isMouseDown, isVertical]);

  const handleWheel = useCallback((e) => {
    if (!isVertical) return;
    
    // Allow natural wheel scrolling
    const slickList = e.currentTarget;
    e.preventDefault();
    
    const delta = e.deltaY;
    const targetScrollTop = slickList.scrollTop + delta;
    
    // Smooth wheel scroll
    const startScrollTop = slickList.scrollTop;
    const distance = targetScrollTop - startScrollTop;
    const duration = 300;
    
    let startTime = null;
    
    const animateScroll = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Easing function for wheel
      const easeOut = 1 - Math.pow(1 - progress, 3);
      slickList.scrollTop = startScrollTop + (distance * easeOut);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animateScroll);
      }
    };
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    animationRef.current = requestAnimationFrame(animateScroll);
  }, [isVertical]);

  useEffect(() => {
    if (!isVertical) return;

    const container = sliderRef.current;
    if (!container) return;

    const slickList = container.querySelector('.slick-list');
    if (!slickList) return;

    // Add event listeners for enhanced drag functionality
    slickList.addEventListener('mousedown', handleMouseDown);
    slickList.addEventListener('mousemove', handleMouseMove);
    slickList.addEventListener('mouseup', handleMouseUp);
    slickList.addEventListener('mouseleave', handleMouseLeave);
    slickList.addEventListener('wheel', handleWheel);
    
    // Prevent text selection and default drag behavior
    slickList.addEventListener('selectstart', (e) => e.preventDefault());
    slickList.addEventListener('dragstart', (e) => e.preventDefault());
    
    // Prevent context menu on right click
    slickList.addEventListener('contextmenu', (e) => e.preventDefault());

    return () => {
      slickList.removeEventListener('mousedown', handleMouseDown);
      slickList.removeEventListener('mousemove', handleMouseMove);
      slickList.removeEventListener('mouseup', handleMouseUp);
      slickList.removeEventListener('mouseleave', handleMouseLeave);
      slickList.removeEventListener('wheel', handleWheel);
      slickList.removeEventListener('selectstart', (e) => e.preventDefault());
      slickList.removeEventListener('dragstart', (e) => e.preventDefault());
      slickList.removeEventListener('contextmenu', (e) => e.preventDefault());
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isVertical, handleMouseDown, handleMouseMove, handleMouseUp, handleMouseLeave, handleWheel]);

  return (
    <div style={style} ref={sliderRef}>
      <StyledSlider {...settings}>{render()}</StyledSlider>
    </div>
  );
};

export default CustomCarousel;
