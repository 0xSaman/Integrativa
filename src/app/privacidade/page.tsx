import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { site } from '@/lib/site'

export const metadata = { title: 'Privacidade e LGPD' }

export default function Privacidade() {
  return (
    <>
      <Header />
      <main className="container-x max-w-3xl py-14">
        <h1 className="text-4xl text-salvia-900">Privacidade e proteção de dados</h1>
        <div className="mt-8 space-y-5 text-salvia-900/85">
          <p>
            Este portal trata dados pessoais e dados pessoais sensíveis de saúde, nos termos da Lei Geral de Proteção de
            Dados (Lei 13.709/2018). O tratamento ocorre para a finalidade de prestação de cuidados de saúde, agendamento e
            acompanhamento clínico, com base na tutela da saúde e no seu consentimento.
          </p>
          <h2 className="text-2xl text-salvia-900">Quem acessa seus dados</h2>
          <p>Somente você e a médica responsável ({site.name}, {site.crm}). Os dados ficam armazenados em banco de dados com criptografia em trânsito e regras de acesso por usuário.</p>
          <h2 className="text-2xl text-salvia-900">Entrevista com inteligência artificial</h2>
          <p>A entrevista de saúde opcional é conduzida por um assistente de IA (Claude, da Anthropic) que organiza suas respostas na ficha de saúde. O texto da conversa é enviado ao provedor apenas para gerar as respostas e não é usado para treinar modelos. A assistente não faz diagnóstico nem prescreve: toda conduta é definida pela médica. A conversa e a ficha ficam disponíveis para você e para a médica.</p>
          <h2 className="text-2xl text-salvia-900">Seus direitos</h2>
          <p>Você pode solicitar a qualquer momento acesso, correção, portabilidade ou exclusão dos seus dados, ressalvada a guarda obrigatória do prontuário médico prevista em norma do CFM.</p>
          <h2 className="text-2xl text-salvia-900">Contato</h2>
          <p>Para assuntos de privacidade, fale pelo WhatsApp {site.whatsappDisplay}.</p>
          <p className="text-sm text-salvia-700">{/* TODO: revisar com assessoria jurídica e indicar encarregado (DPO) */}Última atualização: dezembro de 2026.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
