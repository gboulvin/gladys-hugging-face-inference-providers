# Hugging Face Inference

Utilisez des milliers de modèles ouverts servis par Hugging Face Inference Providers comme assistant IA de Gladys.

## Installation

Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes. Cherchez **Hugging Face Inference** et cliquez sur **Installer**. Attendez le démarrage du conteneur.

## Configuration

1. Créez un jeton d'accès sur [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) avec l'autorisation d'appeler les Inference Providers.
2. Ouvrez l'onglet **Configuration** de l'intégration et collez le jeton.
3. Choisissez le **modèle** (un modèle de chat ; les appels d'outils sont nécessaires pour piloter les appareils). Vous pouvez aussi définir un **modèle rapide** plus petit pour aiguiller chaque requête, le **choix du fournisseur** (le plus rapide, le moins cher ou vos préférences Hugging Face) et la **température**.
4. Enregistrez, puis sélectionnez cette intégration dans les réglages IA de Gladys.

## Utilisation

Une fois sélectionnée, toutes les requêtes IA de Gladys (chat, aiguillage des intentions, action de scène `ai.ask`, résumé hebdomadaire) sont traitées par votre modèle Hugging Face. Si Hugging Face est injoignable, Gladys vous le dit au lieu de basculer sur un autre fournisseur.

## Confidentialité

L'intégration passe par le cloud : les messages du chat, l'historique et les états de vos appareils renvoyés comme résultats d'outils sont transmis à Hugging Face et au fournisseur d'inférence qui sert le modèle. L'inférence est facturée selon votre compte Hugging Face.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-hugging-face-inference-providers/issues).
