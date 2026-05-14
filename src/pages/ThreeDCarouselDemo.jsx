import { ThreeDPhotoCarousel } from "@/components/ui/3d-carousel"

export default function ThreeDCarouselDemo() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">3D Photo Carousel</h1>
          <p className="text-gray-400">Drag left/right to rotate the 3D carousel, click an image to expand</p>
        </div>
        <div className="border border-gray-800 rounded-lg overflow-hidden">
          <ThreeDPhotoCarousel />
        </div>
      </div>
    </div>
  )
}