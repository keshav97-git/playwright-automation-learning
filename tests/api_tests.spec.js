import { test, page, expect } from '@playwright/test'

test('should create a new user via post api', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            name: 'Keshav',
            job: 'Senior SDET'
        }
    })
    expect(response.status()).toBe(201)
    const resBody = await response.json()
    expect(resBody.name).toBe('Keshav')
    expect(resBody.job).toBe('Senior SDET')
    expect(resBody.id).toBeDefined()
})