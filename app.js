(() => {
  const header = document.querySelector('.site-header')
  const menu = header.querySelector('.menu-button')
  const navItems = header.querySelectorAll(".main-nav a")
  const notice = document.querySelector('.notice')
  const smallScreen = window.matchMedia('(max-width: 940px)')
  let noticeTimer

  function setMenu(isOpen) {
    header.classList.toggle('open', isOpen)
    menu.setAttribute('aria-expanded', String(isOpen))
    menu.setAttribute('aria-label', isOpen ? '收起导航' : '展开导航')
  }
  menu.addEventListener('click', () => {
    const opening = !header.classList.contains('open')
    setMenu(opening)
    if (opening) navItems[0].focus({ preventScroll: true })
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      setMenu(false)
      menu.focus()
    }
  })
  for (const event of ['click', 'focusin']) {
    document.addEventListener(event, e => {
      if (!header.contains(e.target) && header.classList.contains('open')) setMenu(false)
    })
  }
  smallScreen.addEventListener('change', () => setMenu(false))

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 4)
  }
  window.addEventListener('scroll', updateHeader, {passive: true})
  window.addEventListener('pageshow', () => {
    setMenu(false)
    updateHeader()
  })
  document.querySelector('.to-top').addEventListener('click', () => {
    window.scrollTo({top: 0})
    header.querySelector('.brand').focus({preventScroll: true})
  })

  function setGroup(buttons, chosen) {
    for (const button of buttons) {
      const selected = button === chosen
      button.setAttribute('aria-pressed', String(selected))
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected
    }
  }
  const planTabs = document.querySelectorAll('[data-plans]')
  if (planTabs.length) {
    const showPlanGroup = () => setGroup(planTabs, location.hash === '#once' ? planTabs[1] : planTabs[0])
    showPlanGroup()
    window.addEventListener('hashchange', showPlanGroup)
    planTabs.forEach(button => button.addEventListener('click', () => {
      setGroup(planTabs, button)
      const fragment = button.dataset.plans === 'once' ? '#once' : ''
      history.replaceState(null, '', location.href.split('#')[0] + fragment)
    }))
  }
  document.querySelectorAll('.plan-more').forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true'
      button.setAttribute('aria-expanded', String(!expanded))
      button.firstChild.data = expanded ? '详情' : '收起'
    })
  })

  const regionTabs = document.querySelectorAll('[data-region]')
  const pins = document.querySelectorAll('[data-pins]')
  function showRegion(button) {
    setGroup(regionTabs, button)
    pins.forEach(group => group.classList.toggle('selected', button.dataset.region === group.dataset.pins))
  }
  regionTabs.forEach(button => button.addEventListener('click', () => showRegion(button)))
  if (regionTabs.length) showRegion(regionTabs[0])

  const search = document.getElementById('search')
  if (search) {
    const topics = [...document.querySelectorAll('[data-topic]')]
    const questions = [...document.querySelectorAll('[data-category]')]
    const title = document.querySelector('.help-status h2')
    const reset = document.getElementById('reset')
    const normalize = text => text.toLowerCase().replace(/\s/g, '')
    const index = questions.map(question => normalize(question.querySelector('summary').textContent + question.querySelector('p').textContent))
    function applyFilters() {
      const topic = topics.find(item => item.getAttribute('aria-pressed') === 'true')
      const category = topic.dataset.topic
      const keyword = normalize(search.value)
      let count = 0
      questions.forEach((question, i) => {
        const matches = (category === '0' || category === question.dataset.category) && index[i].includes(keyword)
        question.hidden = !matches
        if (matches) count++
        else question.open = false
      })
      const total = document.createElement('span')
      total.textContent = count
      title.replaceChildren(keyword ? '搜索结果 ' : topic.textContent.trim() + ' ', total)
      document.querySelector('.no-result').hidden = count !== 0
      reset.hidden = category === '0' && !keyword
    }
    function chooseTopic(selected) {
      topics.forEach(button => button.setAttribute('aria-pressed', String(button === selected)))
      applyFilters()
    }
    search.addEventListener('input', applyFilters)
    topics.forEach(button => button.addEventListener('click', () => chooseTopic(button)))
    reset.addEventListener('click', () => {
      search.value = ''
      chooseTopic(topics[0])
      search.focus()
    })
    window.addEventListener('pageshow', applyFilters)
    function openQuestion() {
      const target = document.getElementById(location.hash.slice(1))
      if (!questions.includes(target)) return
      search.value = ''
      chooseTopic(topics[0])
      target.open = true
    }
    openQuestion()
    window.addEventListener('hashchange', openQuestion)
  }

  function tell(message) {
    clearTimeout(noticeTimer)
    notice.textContent = message
    notice.classList.add('visible')
    noticeTimer = setTimeout(() => notice.classList.remove('visible'), 2600)
  }
  async function copyText(code) {
    try {
      await navigator.clipboard.writeText(code)
      return true
    } catch {
      // Local files and some browsers do not expose the async clipboard.
      const temp = document.createElement('textarea')
      temp.style.cssText = 'position:fixed;left:0;top:0;opacity:0;font-size:16px'
      temp.value = code
      temp.readOnly = true
      document.body.append(temp)
      temp.select()
      try {
        return document.execCommand('copy')
      } catch {
        return false
      } finally {
        temp.remove()
      }
    }
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.dataset.copy
      if (await copyText(code)) {
        button.classList.add('copied')
        tell('已复制优惠码 ' + code + '，结算时可粘贴验证')
        setTimeout(() => button.classList.remove('copied'), 2300)
      } else {
        window.prompt('请手动复制优惠码', code)
      }
    })
  })
})()
