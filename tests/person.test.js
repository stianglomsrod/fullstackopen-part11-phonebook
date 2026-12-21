const { test } = require('node:test')
const assert = require('node:assert/strict')
const Person = require('../models/person')

test('a contact has an id and a trimmed name', async () => {
  const person = new Person({ name: '  Test Testesen ', number: '040-1234567' })
  await person.validate()
  assert.deepEqual(person.toJSON(), {
    id: person.id,
    name: 'Test Testesen',
    number: '040-1234567',
  })
})

test('short names are rejected', async () => {
  const person = new Person({ name: ' Jo ', number: '09-123456' })
  await assert.rejects(person.validate(), /Name must be at least 3 characters long/)
})

test('the number needs a dash after two or three digits', async () => {
  const person = new Person({ name: 'Kari', number: '1234-5678' })
  await assert.rejects(person.validate(), /Use a phone number like/)
})
