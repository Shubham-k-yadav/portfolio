export const smoothScrollTo = (targetId, duration = 800) => {
    const id = targetId.toLowerCase()
    
    if (id === 'home') {
        const startPosition = window.pageYOffset || document.documentElement.scrollTop
        const startTime = performance.now()

        const animateScroll = (currentTime) => {
            const timeElapsed = currentTime - startTime
            const progress = Math.min(timeElapsed / duration, 1)
            // EaseInOutCubic easing for smooth acceleration & deceleration
            const ease = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2

            window.scrollTo(0, startPosition * (1 - ease))

            if (timeElapsed < duration) {
                requestAnimationFrame(animateScroll)
            }
        }
        requestAnimationFrame(animateScroll)
        return
    }

    const elem = document.getElementById(id)
    if (!elem) return

    const targetPosition = elem.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - 20
    const startPosition = window.pageYOffset || document.documentElement.scrollTop
    const distance = targetPosition - startPosition
    const startTime = performance.now()

    const animateScroll = (currentTime) => {
        const timeElapsed = currentTime - startTime
        const progress = Math.min(timeElapsed / duration, 1)
        // EaseInOutCubic easing
        const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2

        window.scrollTo(0, startPosition + distance * ease)

        if (timeElapsed < duration) {
            requestAnimationFrame(animateScroll)
        }
    }
    requestAnimationFrame(animateScroll)
}
