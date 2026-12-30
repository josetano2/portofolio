import React from "react";
import Typewriter from "typewriter-effect";

interface ITypewriterText {
  strings: string[];
}

export default function TypewriterText({ strings }: ITypewriterText) {
  return (
    <Typewriter
      component="span"
      options={{ strings, autoStart: true, loop: true }}
    />
  );
}
