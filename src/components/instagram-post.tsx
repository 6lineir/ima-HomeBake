import Image from 'next/image';
import { Heart, MessageCircle, Play } from 'lucide-react';

interface InstagramPostProps {
  post: {
    id: string;
    imageUrl: string;
    imageHint: string;
    caption: string;
    likes: number;
    comments: number;
    isReel?: boolean;
    postUrl: string;
  };
}

export function InstagramPost({ post }: InstagramPostProps) {
  return (
    <a
      href={post.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative overflow-hidden rounded-2xl shadow-lg glass"
    >
      <Image
        src={post.imageUrl}
        alt={post.caption}
        width={400}
        height={400}
        className="aspect-square object-cover w-full transition-transform duration-500 group-hover:scale-110"
        data-ai-hint={post.imageHint}
      />
      {post.isReel && (
        <div className="absolute top-3 right-3 bg-black/50 p-2 rounded-full">
          <Play className="w-5 h-5 text-white" fill="white" />
        </div>
      )}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
        <div className="flex items-center gap-6 text-white">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            <span className="font-bold text-lg">{post.likes}</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
            <span className="font-bold text-lg">{post.comments}</span>
          </div>
        </div>
      </div>
    </a>
  );
}
