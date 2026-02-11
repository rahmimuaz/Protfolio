import React, { useEffect, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const followerRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    // Only show custom cursor on desktop
    if (window.innerWidth < 768) return;

    const dot = dotRef.current;
    const follower = followerRef.current;
    if (!dot || !follower) return;

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      // Update dot position immediately via DOM (no React state)
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      dot.classList.add('visible');
      follower.classList.add('visible');
    };

    const handleMouseDown = () => dot.classList.add('click');
    const handleMouseUp = () => dot.classList.remove('click');
    const handleMouseLeave = () => {
      dot.classList.remove('visible');
      follower.classList.remove('visible');
    };
    const handleMouseEnter = () => {
      dot.classList.add('visible');
      follower.classList.add('visible');
    };

    // Hover detection via CSS class on body — no per-element listeners needed
    const handleOverTarget = (e) => {
      if (e.target.closest('a, button, .hoverable, input, textarea')) {
        dot.classList.add('hover');
        follower.classList.add('hover');
      }
    };
    const handleOutTarget = (e) => {
      if (e.target.closest('a, button, .hoverable, input, textarea')) {
        dot.classList.remove('hover');
        follower.classList.remove('hover');
      }
    };

    // Smooth follower animation via RAF + direct DOM manipulation
    const animateFollower = () => {
      followerPos.current.x += (mouse.current.x - followerPos.current.x) * 0.12;
      followerPos.current.y += (mouse.current.y - followerPos.current.y) * 0.12;
      follower.style.transform = `translate(${followerPos.current.x}px, ${followerPos.current.y}px) translate(-50%, -50%)`;
      rafId.current = requestAnimationFrame(animateFollower);
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleOverTarget, { passive: true });
    document.addEventListener('mouseout', handleOutTarget, { passive: true });

    rafId.current = requestAnimationFrame(animateFollower);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleOverTarget);
      document.removeEventListener('mouseout', handleOutTarget);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
};

export default React.memo(CustomCursor);
