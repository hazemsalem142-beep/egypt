let sound = document.getElementById('sound')
let h1 = document.getElementById('text')
let h12 = document.getElementById('start')

start.onclick = () => {

    sound.play()
    h12.hidden = true
    h1.hidden = false

    setTimeout(() => {
        h1.style.transition = 1.5 + 's'
        h1.innerHTML = 'بلادي بلادي نشيد بقولو كل يوم و انادي'
        setTimeout(() => {
            h1.innerHTML = 'باسمك انت و العالم اصادي'
            setTimeout(() => {
                h1.innerHTML = 'يا عمري كله يا شهادت ميلادي'
                setTimeout(() => {
                    h1.innerHTML = 'فداكي حياتي يا حب عايشه جيل من بعد جيل'
                    setTimeout(() => {
                        h1.innerHTML = 'تحيا مصر كلمة قالها كل مصري في انتصاره'
                          setTimeout(() => {
                        h1.innerHTML = 'تحيا مصر وكل جندي عاشلها ليله ونهاره'
                        setTimeout(() => {
                        h1.innerHTML = 'هتناديني هتلاقيني تحت امرك'
                             setTimeout(() => {
                        h1.innerHTML = 'عمري مش هيسوى حاجة جنب عمرك'
                           setTimeout(() => {
                        h1.innerHTML = 'انتي اغلى حاجة عندي حبي واصل منتهاه'
                        setTimeout(() => {
                            sound.pause()
                            sound.currentTime = 0
                            alert('made by Hazem Ehab ♥ ☻ ♥')
                            setTimeout(() => {
                                location.reload()
                            },2000)
                        },13000)
                    },4000)
                    },3000)
                    },7000)
                    },7000)
                    },9000)
                },3000)
            },4000)
        },7000)
    },10000.90)
}
