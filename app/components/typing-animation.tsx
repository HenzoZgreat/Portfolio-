"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

export default function TypingAnimation() {
  const roles = portfolio.identity.roles;
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (!isDeleting && displayText === role) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayText === "") {
      setRoleIndex((index) => (index + 1) % roles.length);
      setIsDeleting(false);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            role.slice(0, displayText.length + (isDeleting ? -1 : 1)),
          );
        },
        isDeleting ? 40 : 75,
      );
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [displayText, isDeleting, roleIndex]);

  return (
    <span className="typing-text" aria-label={roles[roleIndex]}>
      <span aria-hidden="true">{displayText}</span>
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}
