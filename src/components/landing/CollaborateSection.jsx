import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import IdeaForm from "./IdeaForm";

export default function CollaborateSection() {
  return (
    <div className="w-full relative">
      <ContainerScroll
        titleComponent={null}
      >
        <div className="relative w-full h-full">
          <img
            src="/images/0021a229b_IMG_7059.jpg"
            alt="Climbing"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="px-6 md:px-16 lg:px-24 max-w-6xl">
              <IdeaForm />
            </div>
          </div>
        </div>
      </ContainerScroll>
    </div>
  );
}