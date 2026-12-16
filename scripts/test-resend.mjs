#!/usr/bin/env node
// Script de diagnóstico do Resend - testa chave e par remetente/destinatário
// Uso: node --env-file=.env.local scripts/test-resend.mjs

import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = resolve(__dirname, '..');

// Carrega .env.local se existir
import { loadEnvFile } from 'node:process';
loadEnvFile(resolve(projectRoot, '.env.local'));

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;

function printEnvStatus() {
  console.log('=== Variáveis de ambiente ===');
  console.log(`RESEND_API_KEY: ${RESEND_API_KEY ? 'presente' : 'ausente'}`);
  console.log(`CONTACT_TO_EMAIL: ${CONTACT_TO_EMAIL ? 'presente' : 'ausente'}`);
  console.log(`CONTACT_FROM_EMAIL: ${CONTACT_FROM_EMAIL ? 'presente' : 'ausente'}`);
}

async function testResend() {
  printEnvStatus();

  const missing = [];
  if (!RESEND_API_KEY) missing.push('RESEND_API_KEY');
  if (!CONTACT_TO_EMAIL) missing.push('CONTACT_TO_EMAIL');
  if (!CONTACT_FROM_EMAIL) missing.push('CONTACT_FROM_EMAIL');

  if (missing.length > 0) {
    console.error('\n❌ Variáveis ausentes:', missing.join(', '));
    console.error('Crie .env.local com as variáveis necessárias.');
    process.exit(1);
  }

  console.log('\n=== Enviando e-mail de teste via Resend ===');

  const payload = {
    from: CONTACT_FROM_EMAIL.trim().replace(/^["']|["']$/g, ''),
    to: [CONTACT_TO_EMAIL.trim().replace(/^["']|["']$/g, '')],
    subject: '[Portfólio] Teste de envio',
    text: 'Este é um e-mail de teste do script de diagnóstico.',
    html: '<p>Este é um e-mail de teste do script de diagnóstico.</p>'
  };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let responseData;
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { raw: responseText };
    }

    console.log(`\nStatus HTTP: ${response.status}`);
    console.log('Resposta do Resend:', JSON.stringify(responseData, null, 2));

    if (!response.ok) {
      const message = responseData?.message || responseText || 'Erro desconhecido';
      console.error('\n❌ Falha no envio:');
      interpretError(response.status, message);
      process.exit(1);
    }

    console.log('\n✅ E-mail de teste enviado com sucesso!');
  } catch (error) {
    console.error('\n❌ Erro de conexão/rede:', error.message);
    console.error('   → falha de conexão com o Resend');
    process.exit(1);
  }
}

function interpretError(status, message) {
  const msg = message.toLowerCase();

  if (status === 401 || status === 403) {
    if (msg.includes('api key') || msg.includes('unauthorized') || msg.includes('invalid')) {
      console.error('   → chave inválida ou sem permissão');
    } else if (msg.includes('only send to your own email') || msg.includes('verified') || msg.includes('own email')) {
      console.error('   → com onboarding@resend.dev o destino precisa ser o e-mail da conta Resend, ou verifique um domínio');
    } else {
      console.error('   → erro de autenticação/permissão');
    }
  } else if (status === 422) {
    if (msg.includes('from') || msg.includes('sender')) {
      console.error('   → remetente (from) inválido ou não verificado');
    } else if (msg.includes('to') || msg.includes('recipient')) {
      console.error('   → destinatário (to) inválido');
    } else {
      console.error('   → validação de campo falhou:', message);
    }
  } else if (status >= 500) {
    console.error('   → erro no servidor do Resend');
  } else {
    console.error('   → erro:', message);
  }
}

testResend();