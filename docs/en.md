# Hugging Face Inference

Use thousands of open models served by Hugging Face Inference Providers as the AI assistant of Gladys.

## Installation

In Gladys, open **Integrations**, then the external integrations store. Search for **Hugging Face Inference** and click **Install**. Wait for the container to start.

## Configuration

1. Create an access token on [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) with the permission to call Inference Providers.
2. Open the **Configuration** tab of the integration and paste the token.
3. Choose the **model** (a chat model; tool calling is needed to control devices). Optionally set a smaller **fast model** used to route each request, the **provider selection** (fastest, cheapest or your Hugging Face preferences) and the **temperature**.
4. Save, then select this integration in the AI settings of Gladys.

## Usage

Once selected, every AI request of Gladys (chat, intent routing, scene `ai.ask` action, weekly digest) is answered by your Hugging Face model. If Hugging Face is unreachable, Gladys tells you instead of falling back to another provider.

## Privacy

The integration uses the cloud: chat messages, history, and the states of your devices sent as tool results are transmitted to Hugging Face and to the inference provider serving the model. Inference is billed according to your Hugging Face account.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-hugging-face-inference-providers/issues).
