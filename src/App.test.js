// @vitest-environment jsdom

import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App.vue'

describe('quiz app', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('introduces the quiz and full question count', () => {
    const wrapper = mount(App)

    expect(wrapper.get('h1').text()).toContain('SystemVerilog')
    expect(wrapper.text()).toContain('120문제')
  })

  it('grades an answer and reveals the explanation', async () => {
    const wrapper = mount(App)

    await wrapper.get('[data-testid="answer-input"]').setValue('logic')
    await wrapper.get('form').trigger('submit')
    await nextTick()

    expect(wrapper.get('[aria-live="polite"]').text()).toContain('정답입니다')
    expect(wrapper.text()).toContain('기존 Verilog의')
  })
})
