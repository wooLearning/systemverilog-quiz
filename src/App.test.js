// @vitest-environment jsdom

import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App.vue'

describe('quiz app', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('opens directly on the compact quiz workspace', () => {
    const wrapper = mount(App)

    expect(wrapper.find('.hero').exists()).toBe(false)
    expect(wrapper.get('.study-toolbar').exists()).toBe(true)
    expect(wrapper.get('.question-card').exists()).toBe(true)
    expect(wrapper.text()).toContain('180문제')
  })

  it('grades an answer and reveals the explanation', async () => {
    const wrapper = mount(App)

    await wrapper.get('[data-testid="answer-input"]').setValue('logic')
    await wrapper.get('form').trigger('submit')
    await nextTick()

    expect(wrapper.get('[aria-live="polite"]').text()).toContain('정답입니다')
    expect(wrapper.text()).toContain('기존 Verilog의')
  })

  it('jumps directly to a question by its global number', async () => {
    const wrapper = mount(App)

    await wrapper
      .get('[aria-label="10번 문제로 이동"]')
      .trigger('click')
    await nextTick()

    expect(wrapper.get('.question-kicker').text()).toBe('QUESTION 10')
    expect(wrapper.get('.question-position').text()).toBe('10 / 180')
  })
})
