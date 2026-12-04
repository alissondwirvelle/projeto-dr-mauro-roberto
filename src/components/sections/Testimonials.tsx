import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, UserRound } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "Minha experiência foi incrível! No começo, tinha receio de fazer o tratamento, mas depois percebi que deveria ter começado antes. Fiquei muito satisfeito com o atendimento do Mauro e recomendo!",
    name: "Maycon Roberto",
  },
  {
    id: 2,
    quote:
      "Gostei muito do cuidado e da atenção durante todo o atendimento. O Mauro demonstrou preocupação em entender meu caso, conduziu o tratamento com profissionalismo e pontualidade e me fez sentir segura e bem acolhida.",
    name: "Marta dos Santos",
  },
  {
    id: 3,
    quote:
      "Recomendo o atendimento do Mauro sem dúvidas! Além de ser um excelente profissional, é muito cuidadoso e atencioso. Gostei tanto da experiência que já agendei meu retorno.",
    name: "Marcos Silva",
  },
] as const;

export function Testimonials() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonialSwipeStartX = useRef<number | null>(null);

  return (
    <section id="depoimentos" className="section testimonial-section">
      <div className="container testimonial-content reveal">
        <div className="section-heading centered">
          <span className="eyebrow">CADA JORNADA IMPORTA</span>
          <h2>
            O que os <strong>pacientes</strong> dizem
          </h2>
          <p>
            Cada experiência é única. O cuidado começa com atenção, escuta e respeito às
            necessidades de cada pessoa.
          </p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card reveal-item" key={testimonial.id}>
              <Quote strokeWidth={1.4} />
              <p>{testimonial.quote}</p>
              <div>
                <span className="patient-avatar">
                  <UserRound size={19} />
                </span>
                <span>
                  {testimonial.name}
                </span>
              </div>
            </article>
          ))}
        </div>
        <div
          className="testimonial-carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" && testimonialIndex > 0) {
              event.preventDefault();
              setTestimonialIndex((current) => current - 1);
            }
            if (event.key === "ArrowRight" && testimonialIndex < 2) {
              event.preventDefault();
              setTestimonialIndex((current) => current + 1);
            }
          }}
        >
          <div
            className="testimonial-carousel-viewport"
            onTouchStart={(event) => {
              testimonialSwipeStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (testimonialSwipeStartX.current === null) return;
              const endX = event.changedTouches[0]?.clientX;
              if (endX === undefined) return;
              const distance = endX - testimonialSwipeStartX.current;
              if (Math.abs(distance) >= 45) {
                setTestimonialIndex((current) =>
                  distance < 0
                    ? Math.min(current + 1, 2)
                    : Math.max(current - 1, 0),
                );
              }
              testimonialSwipeStartX.current = null;
            }}
          >
            <div
              className="testimonial-carousel-track"
              style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <article
                  className="testimonial-card testimonial-carousel-card reveal-item"
                  key={testimonial.id}
                  aria-hidden={testimonialIndex !== index}
                  aria-label={`Depoimento ${index + 1} de 3`}
                >
                  <Quote strokeWidth={1.4} />
                  <p>{testimonial.quote}</p>
                  <div>
                    <span className="patient-avatar">
                      <UserRound size={19} />
                    </span>
                    <span>
                      {testimonial.name}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="testimonial-carousel-controls">
            <button
              type="button"
              className="testimonial-carousel-arrow testimonial-carousel-arrow-prev"
              aria-label="Ver depoimento anterior"
              disabled={testimonialIndex === 0}
              onClick={() =>
                setTestimonialIndex((current) => Math.max(current - 1, 0))
              }
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <div className="testimonial-carousel-indicators" aria-label="Selecionar depoimento">
              {testimonials.map((testimonial, index) => (
                <button
                  type="button"
                  key={testimonial.id}
                  className={testimonialIndex === index ? "is-active" : ""}
                  aria-label={`Ir para o depoimento ${index + 1}`}
                  aria-current={testimonialIndex === index ? "true" : undefined}
                  onClick={() => setTestimonialIndex(index)}
                />
              ))}
            </div>
            <button
              type="button"
              className="testimonial-carousel-arrow testimonial-carousel-arrow-next"
              aria-label="Ver próximo depoimento"
              disabled={testimonialIndex === 2}
              onClick={() =>
                setTestimonialIndex((current) => Math.min(current + 1, 2))
              }
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
