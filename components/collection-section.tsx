import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function CollectionSection() {
  return (
    <section id="collection" className="py-24 lg:py-32 bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] relative">
              <Image
                src="/images/collection.jpg"
                alt="MAISON 2024 컬렉션"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/60 mb-4">
              New Collection
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-primary-foreground leading-tight mb-8">
              2024 S/S
              <br />
              Collection
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">
              자연에서 영감을 받은 2024 봄여름 컬렉션은 
              유기적인 실루엣과 자연스러운 텍스처를 통해 
              편안하면서도 세련된 스타일을 제안합니다.
            </p>
            <p className="text-primary-foreground/80 leading-relaxed mb-12">
              지속 가능한 소재와 시간을 초월하는 디자인이 만나 
              환경과 감각 모두를 생각하는 새로운 패션의 기준을 
              제시합니다.
            </p>

            <a 
              href="/collection" 
              className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase text-primary-foreground border border-primary-foreground/50 px-8 py-4 hover:bg-primary-foreground hover:text-foreground transition-all"
            >
              컬렉션 둘러보기
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
