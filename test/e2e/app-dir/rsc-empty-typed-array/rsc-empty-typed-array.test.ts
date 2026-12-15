import { nextTestSetup } from 'e2e-utils'

describe('rsc-empty-typed-array', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  it('renders an empty typed array prop next to a long row', async () => {
    const res = await next.fetch('/')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('0<!-- --> bytes, <!-- -->40<!-- --> entries')

    const browser = await next.browser('/')
    expect(await browser.elementByCss('#item').text()).toBe(
      '0 bytes, 40 entries'
    )
  })
})
