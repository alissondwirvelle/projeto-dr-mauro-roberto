import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  [
    "Quanto tempo dura uma sessão de fisioterapia?",
    "As sessões de fisioterapia duram, em média, 40 minutos. Esse tempo é dedicado ao atendimento individualizado, respeitando as necessidades e os objetivos de cada paciente.",
  ],
  [
    "Como funciona a primeira sessão de avaliação?",
    "Na primeira sessão, é realizada uma avaliação individualizada para compreender a origem da lesão ou condição apresentada, o histórico de saúde e os fatores que podem estar relacionados ao quadro. Com essas informações, é possível definir um plano de tratamento adequado às necessidades de cada paciente.",
  ],
  [
    "Quantas sessões serão necessárias para o meu caso?",
    "A quantidade de sessões varia de acordo com a condição apresentada, a complexidade do caso e a evolução de cada paciente. A frequência e a duração do tratamento são definidas conforme a resposta ao acompanhamento e as necessidades individuais.",
  ],
  [
    "É necessário encaminhamento médico?",
    "Não. Você pode procurar atendimento fisioterapêutico diretamente, sem a necessidade de encaminhamento médico prévio.",
  ],
  [
    "Como agendar o atendimento domiciliar?",
    "Para agendar um atendimento domiciliar, basta entrar em contato pelo WhatsApp. Vamos verificar a disponibilidade e combinar a data mais próxima, de acordo com sua necessidade e a agenda de atendimento.",
  ],
];

export function FAQ() {
  return (
    <section id="faq" className="section faq-section">
      <div className="container faq-grid faq-content reveal">
        <div className="section-heading">
          <span className="eyebrow">TIRE SUAS DÚVIDAS</span>
          <h2>Perguntas Frequentes</h2>
          <p>
            Antes de dar o primeiro passo,
            <br />é natural ter perguntas.
          </p>
          <span className="provisional-note">
            Informações provisórias, sujeitas à confirmação do profissional.
          </span>
        </div>
        <Accordion type="single" collapsible className="faq-list">
          {faqs.map(([question, answer], index) => (
            <AccordionItem value={`question-${index}`} key={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
