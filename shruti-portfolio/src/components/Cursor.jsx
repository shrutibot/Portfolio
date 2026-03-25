import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const curRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pos.current.mx = e.clientX;
      pos.current.my = e.clientY;
      if (curRef.current) {
        curRef.current.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
      }
    };
    document.addEventListener('mousemove', onMove);

    const animRing = () => {
      const p = pos.current;
      p.rx += (p.mx - p.rx) * 0.1;
      p.ry += (p.my - p.ry) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${p.rx - 17}px, ${p.ry - 17}px)`;
      }
      requestAnimationFrame(animRing);
    };
    animRing();

    const addHover = () => {
      document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          if (ringRef.current) { ringRef.current.style.width = '50px'; ringRef.current.style.height = '50px'; }
        });
        el.addEventListener('mouseleave', () => {
          if (ringRef.current) { ringRef.current.style.width = '34px'; ringRef.current.style.height = '34px'; }
        });
      });
    };
    addHover();

    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div className="cur" ref={curRef} />
      <div className="cur-ring" ref={ringRef} />
    </>
  );
}
