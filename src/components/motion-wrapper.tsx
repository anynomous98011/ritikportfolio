"use client";
import { motion, type MotionProps } from "framer-motion";
import type { HTMLAttributes } from "react";

type MotionWrapperProps = HTMLAttributes<HTMLDivElement> & MotionProps;

export const MotionWrapper = ({ children, ...props }: MotionWrapperProps) => {
  return <motion.div {...props}>{children}</motion.div>;
};
