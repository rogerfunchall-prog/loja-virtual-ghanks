import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container narrow className="py-20 text-center sm:py-28">
      <p className="eyebrow text-rose-700">Erro 404</p>
      <h1 className="mt-4 text-3xl leading-tight sm:text-4xl">
        Não encontramos essa página
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-500">
        O link pode ter mudado ou a peça saiu do catálogo. Que tal ver o que está
        disponível agora?
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/produtos">Ver produtos</ButtonLink>
        <ButtonLink href="/" variant="outline">
          Voltar ao início
        </ButtonLink>
      </div>
    </Container>
  );
}
