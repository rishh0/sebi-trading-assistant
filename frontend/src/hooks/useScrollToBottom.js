import { useEffect, useRef, useState } from "react";

const NEAR_BOTTOM_PX = 150;

function getDistanceFromBottom() {
  return (
    document.documentElement.scrollHeight - window.scrollY - window.innerHeight
  );
}

// Follows new messages while the user is near the bottom, and reports when
// they have scrolled far enough up to need a "jump to bottom" button.
export function useScrollToBottom(messages) {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (getDistanceFromBottom() < NEAR_BOTTOM_PX) {
      chatEndRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, [messages]);

  useEffect(() => {
    function handleScroll() {
      setShowScrollButton(getDistanceFromBottom() > NEAR_BOTTOM_PX);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [messages]);

  function scrollToBottom() {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return { chatEndRef, showScrollButton, scrollToBottom };
}
