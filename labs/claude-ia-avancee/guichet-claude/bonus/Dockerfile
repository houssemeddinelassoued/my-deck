# Bonus · image d'agent isolée pour le dépôt Guichet (backend Java + frontend TypeScript).
#   docker build -t guichet-agent -f bonus/Dockerfile .
#   docker run --rm -it -v "$PWD:/travail" -w /travail --cap-add NET_ADMIN guichet-agent bash
FROM node:22-bookworm

# Outils réseau pour le pare-feu en liste blanche, et Git.
RUN apt-get update \
 && apt-get install -y --no-install-recommends iptables ipset dnsutils git ca-certificates sudo \
 && rm -rf /var/lib/apt/lists/*

# Claude Code en ligne de commande.
RUN npm install -g @anthropic-ai/claude-code

# Backend Java : JDK 21 (copié de l'image Temurin officielle) et Maven.
COPY --from=eclipse-temurin:21-jdk /opt/java/openjdk /opt/java/openjdk
ENV JAVA_HOME=/opt/java/openjdk PATH=/opt/java/openjdk/bin:$PATH
RUN apt-get update && apt-get install -y --no-install-recommends maven && rm -rf /var/lib/apt/lists/*

COPY bonus/pare-feu.sh /usr/local/bin/pare-feu.sh
RUN chmod +x /usr/local/bin/pare-feu.sh \
 && echo "node ALL=(root) NOPASSWD: /usr/local/bin/pare-feu.sh" > /etc/sudoers.d/pare-feu

USER node
WORKDIR /travail
# Le pare-feu est posé à chaque démarrage, puis la commande demandée est lancée.
ENTRYPOINT ["/bin/sh", "-c", "sudo /usr/local/bin/pare-feu.sh && exec \"$@\"", "--"]
CMD ["bash"]
