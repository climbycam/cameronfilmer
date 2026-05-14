import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";

const mediaItems = [
  {
    id: 1,
    type: "image",
    title: "Mountain Adventure",
    desc: "Exploring the peaks",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 2,
    type: "video",
    title: "Ocean Waves",
    desc: "Peaceful ocean scenery",
    url: "https://cdn.pixabay.com/video/2020/03/11/35972-407656782_large.mp4",
    span: "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "Forest Path",
    desc: "Mystical forest trail",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
    span: "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 4,
    type: "image",
    title: "Autumn Leaves",
    desc: "Fall colors",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 5,
    type: "video",
    title: "Waterfall",
    desc: "Nature's power",
    url: "https://cdn.pixabay.com/video/2019/11/04/29736-365687692_large.mp4",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 6,
    type: "image",
    title: "Beach Paradise",
    desc: "Tropical getaway",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop",
    span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 7,
    type: "video",
    title: "Sunset Timelapse",
    desc: "Golden hour magic",
    url: "https://cdn.pixabay.com/video/2016/11/29/6546-187774196_large.mp4",
    span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  },
];

export default function InteractiveGalleryPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b]">
      <InteractiveBentoGallery
        mediaItems={mediaItems}
        title="Adventure Gallery"
        description="Drag and explore our curated collection of moments"
      />
    </div>
  );
}