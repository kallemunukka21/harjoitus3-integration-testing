// test/test.js
const { expect } = require('chai');
const { hexToRgb } = require('../converter');
const request = require('supertest');
const server = require('../server');

// 1. UNIT TEST (Yksikkötesti)
describe('Hex to RGB Converter Unit Test', () => {
  it('muuntaa ffffff -> {r:255, g:255, b:255}', () => {
    const result = hexToRgb('ffffff');
    expect(result).to.deep.equal({ r: 255, g: 255, b: 255 });
  });
});

// 2. INTEGRATION TEST (Integraatiotesti)
describe('REST API Integration Test', () => {
  it('GET /convert?hex=000000 palauttaa 200 ja oikean RGB:n', (done) => {
    request(server)
      .get('/convert?hex=000000')
      .expect(200)
      .end((err, res) => {
        expect(res.body).to.deep.equal({ r: 0, g: 0, b: 0 });
        done();
      });
  });
});