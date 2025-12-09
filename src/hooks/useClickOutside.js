
// ============================================
// hooks/useClickOutside.js
// ============================================

import { useEffect } from 'react';

/**
 * useClickOutside Hook
 * Detects clicks outside a referenced element
 * Perfect for closing modals, dropdowns, etc.
 * 
 * @param {React.RefObject} ref - React ref to the element
 * @param {function} handler - Callback when click outside occurs
 */

export const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      // Do nothing if clicking ref's element or descendent elements
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
};

// Usage Example:
// const dropdownRef = useRef(null);
// const [isOpen, setIsOpen] = useState(false);
// 
// useClickOutside(dropdownRef, () => setIsOpen(false));
// 
// return (
//   <div ref={dropdownRef}>
//     <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
//     {isOpen && <DropdownMenu />}
//   </div>
// );
export default useClickOutside;