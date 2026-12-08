

## ADR-025 — Monte seu visual sem armazenar fotos
O repositório Style estava vazio, então o recurso foi desenhado do zero. Decisão: a foto não é persistida (nem em D1 nem em R2, que teria custo/risco); vai direto ao provedor de IA com visão e é descartada. Alternativas descartadas: guardar histórico de looks (aumenta risco LGPD) e IA no navegador (pesada, pior qualidade). Consequência: sem histórico; o cliente refaz quando quiser.
