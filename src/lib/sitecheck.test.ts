import { describe, expect, it } from 'vitest'
import { gradePage, isSocial, siteHost, siteUrls } from './sitecheck'

const words = (n: number) => 'word '.repeat(n)
const good = `<html><head><title>Asha</title><meta name="viewport" content="width=device-width"></head><body>${words(200)}<a href="tel:+91">Call</a> © 2026</body></html>`
const grade = (html: string, url = 'https://asha.in/', code = 200) => gradePage('asha.in', { code, url, html }, 2026)

describe('siteHost', () => {
  it('reads what owners type', () => {
    expect(siteHost(' www.MyShop.in/about ')).toBe('www.myshop.in')
    expect(siteHost('http://myshop.co.in')).toBe('myshop.co.in')
  })
  it('refuses anything that is not a public website', () => {
    for (const bad of ['', 'my shop', 'myshop', 'localhost', '127.0.0.1', 'http://10.0.0.1/', 'http://[::1]/', '2130706433', 'ftp://a.com', 'a.com:8080', 'http://u:p@a.com', 'x.internal'])
      expect(siteHost(bad), bad).toBeNull()
  })
})

describe('gradePage', () => {
  it('finds nothing wrong with a good page', () => expect(grade(good)).toEqual({ host: 'asha.in', status: 'ok', issues: [] }))
  it('knows a dead site from one that blocks robots', () => {
    expect(grade('', 'https://asha.in/', 530).status).toBe('dead')
    expect(grade('', 'https://asha.in/', 404).status).toBe('dead')
    for (const c of [401, 403, 429, 503]) expect(grade('', 'https://asha.in/', c).status).toBe('blocked')
  })
  it('sees parked domains and links to Instagram', () => {
    expect(grade('<h1>Buy this domain</h1>').status).toBe('parked')
    expect(grade('<title>Your domain is expired</title>').status).toBe('parked')
    expect(grade(good, 'https://www.instagram.com/asha').status).toBe('social')
    expect(isSocial('sites.google.com')).toBe(false)
  })
  it('lists what is wrong with an old page', () => {
    const r = grade(`<body>${words(200)} &copy; 2015-2018</body>`, 'http://asha.in/')
    expect(r.issues).toEqual(['not_secure', 'no_mobile', 'old_year', 'no_contact_tap', 'no_title'])
    expect(r.year).toBe(2018)
  })
  it('does not judge the words of a page drawn by JavaScript', () => {
    const r = grade('<title>A</title><meta name="viewport"><div id="root"></div><script src="a.js"></script>')
    expect(r.issues).toEqual([])
  })
})

it('tries https, http and www', () => {
  expect(siteUrls('asha.in')).toEqual(['https://asha.in/', 'http://asha.in/', 'https://www.asha.in/'])
  expect(siteUrls('www.asha.in')).toHaveLength(2)
})
