class LegacyPaymentSystem {
    makePayment(amount) {
      console.log(`Pagando R$${amount} com sistema legado.`);
    }
  }
  
  class ModernPaymentAPI {
    process(amountInCents) {
      console.log(`Pagamento de R$${amountInCents / 100} via API moderna.`);
    }
  }
  
  class PaymentProcessor extends LegacyPaymentSystem {
    constructor(externalService) {
        super();
        this.externalService = externalService;
    }
  
    makePayment(amount) {
      this.externalService.process(amount);
    }
  }
  
  // Cliente
  function payment(legacyPaymentSystem, amount) {
    legacyPaymentSystem.makePayment(amount);
  }

  //legado
  const teste = new LegacyPaymentSystem();
  payment(teste, 1000);

  //moderno
  const legacy = new ModernPaymentAPI();
  const processor = new PaymentProcessor(legacy);
  processor.makePayment(100);
  