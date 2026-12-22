export const mailProvider = {
  configured: false,

  async createMailbox() {
    throw new Error(
      "Fournisseur de boîtes e-mail non configuré."
    );
  },

  async getInbox() {
    throw new Error(
      "Service de réception non configuré."
    );
  },

  async sendEmail() {
    throw new Error(
      "Service d'envoi non configuré."
    );
  }
};
