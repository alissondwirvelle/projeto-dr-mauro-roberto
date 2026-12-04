import { House, MapPin } from "lucide-react";
import { AppointmentButton } from "@/components/AppointmentButton";
import { clinicAddress, clinicMapsUrl } from "@/lib/contact";
import salaDeFisio from "@/assets/images/sala-de-fisio.webp";

export function Attendance() {
  return (
    <section id="atendimento" className="section location-section">
      <div className="container location-content reveal">
        <div className="section-heading split-heading location-heading">
          <div>
            <span className="eyebrow">PERTO DE VOCÊ</span>
            <h2>
              Seu atendimento, da forma que você <strong>precisa</strong>.
            </h2>
          </div>
          <p>Encontre a modalidade que faz sentido para o seu momento.</p>
        </div>
        <div className="location-grid">
          <article className="location-place reveal-item">
            <div className="presence-image">
              <img
                className="presence-image-photo"
                src={salaDeFisio}
                alt="Imagem ilustrativa de uma sala de fisioterapia, não necessariamente do local de atendimento."
                loading="lazy"
              />
            </div>
            <div className="location-copy">
              <span className="eyebrow">
                <MapPin size={14} /> NA RESIDÊNCIA DO PROFISSIONAL
              </span>
              <h3>Atendimento presencial</h3>
              <p>
                Um atendimento individualizado, realizado na residência do profissional, com
                atenção às suas necessidades.
              </p>
              <div className="location-detail">
                <MapPin size={17} />
                <a
                  href={clinicMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir o endereço no Google Maps"
                >
                  {clinicAddress}
                </a>
              </div>
            </div>
          </article>
          <article className="location-home reveal-item">
            <House strokeWidth={1} className="large-house" />
            <span className="eyebrow">NO CONFORTO DA SUA CASA</span>
            <h3>
              Atendimento
              <br />
              domiciliar
            </h3>
            <p>
              O cuidado fisioterapêutico vai até sua residência, respeitando suas necessidades e
              sua rotina.
            </p>
            <div className="location-detail">
              <MapPin size={17} />
              <span>
                Regiões atendidas: Bonito, Barra de Guabiraba, Camocim de São Félix e São Joaquim.
              </span>
            </div>
            <AppointmentButton label="Consultar disponibilidade" />
          </article>
        </div>
      </div>
    </section>
  );
}
