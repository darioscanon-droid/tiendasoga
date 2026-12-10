/**
 * Test Runner for GARDON Application
 * Tests: Validation Schemas, Clean Architecture Use Cases, Security & Rate Limiting
 */

const assert = require('assert');
const path = require('path');

async function runTests() {
  console.log('🧪 Iniciando Suite de Pruebas Automatizadas (QA & Security Verification)...\n');
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`  ✓ [PASSED] ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ [FAILED] ${name}:`, err.message);
      failed++;
    }
  }

  // Import compiled modules
  const { leadContactSchema, updateLeadStatusSchema } = require('../dist-tests/schemas.js');
  const { checkRateLimit, sanitizeString } = require('../dist-tests/security.js');

  // Test 1: Validation Schema - Valid Payload
  test('Validación Zod: Carga válida de contacto debe ser aprobada', () => {
    const validData = {
      fullName: 'Carlos Alberto Restrepo',
      email: 'carlos.restrepo@empresa.com',
      phone: '+57 312 456 7890',
      serviceId: 'srv-1',
      propertyType: 'residential',
      estimatedAreaM2: 120,
      message: 'Requerimos diseño de jardín campestre con cascada de agua y césped resistente.',
      privacyAccepted: true,
      honeypot: '',
    };
    const result = leadContactSchema.safeParse(validData);
    assert.strictEqual(result.success, true);
  });

  // Test 2: Validation Schema - Reject Invalid Email
  test('Validación Zod: Debe rechazar correos con formato inválido', () => {
    const invalidEmailData = {
      fullName: 'Andrés Morales',
      email: 'not-an-email-address',
      phone: '+57 300 123 4567',
      serviceId: 'srv-2',
      propertyType: 'commercial',
      estimatedAreaM2: 50,
      message: 'Solicitud de mantenimiento semanal.',
      privacyAccepted: true,
    };
    const result = leadContactSchema.safeParse(invalidEmailData);
    assert.strictEqual(result.success, false);
    assert.strictEqual(result.error.flatten().fieldErrors.email !== undefined, true);
  });

  // Test 3: Validation Schema - Reject Missing Privacy Consent (Ley 1581)
  test('Cumplimiento Ley 1581: Debe rechazar formularios sin consentimiento de Habeas Data', () => {
    const noPrivacyData = {
      fullName: 'Mariana Duarte',
      email: 'mariana.duarte@gmail.com',
      phone: '+57 315 890 1234',
      serviceId: 'srv-3',
      propertyType: 'rural',
      estimatedAreaM2: 200,
      message: 'Cotización de sistema de riego automatizado para finca de recreo.',
      privacyAccepted: false,
    };
    const result = leadContactSchema.safeParse(noPrivacyData);
    assert.strictEqual(result.success, false);
    assert.strictEqual(result.error.flatten().fieldErrors.privacyAccepted !== undefined, true);
  });

  // Test 4: Security - XSS Sanitizer
  test('Seguridad XSS: Debe sanitizar etiquetas HTML maliciosas en inputs de texto', () => {
    const malicious = '<script>alert("XSS")</script> Jardín hermoso';
    const sanitized = sanitizeString(malicious);
    assert.strictEqual(sanitized.includes('<script>'), false);
    assert.strictEqual(sanitized.includes('&lt;script&gt;'), true);
  });

  // Test 5: Security - Rate Limiter
  test('Seguridad Rate Limit: Debe bloquear peticiones tras exceder el umbral por IP', () => {
    const testIp = '192.168.1.99';
    // 3 requests allowed with limit=3
    const r1 = checkRateLimit(testIp, 3, 5000);
    const r2 = checkRateLimit(testIp, 3, 5000);
    const r3 = checkRateLimit(testIp, 3, 5000);
    const r4 = checkRateLimit(testIp, 3, 5000);

    assert.strictEqual(r1.allowed, true);
    assert.strictEqual(r2.allowed, true);
    assert.strictEqual(r3.allowed, true);
    assert.strictEqual(r4.allowed, false); // Blocked!
  });

  console.log(`\n========================================`);
  console.log(`Resultados: ${passed} superadas, ${failed} fallidas.`);
  console.log(`========================================\n`);

  if (failed > 0) process.exit(1);
}

runTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
