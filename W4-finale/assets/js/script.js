const arrows = document.querySelectorAll(".arrow")

arrows.forEach((arrow) => {
    arrow.addEventListener(`click`, () => {
        const filmSection = arrow.closest("section")

        const filmRow = filmSection.querySelector(".films")
        if (arrow.classList.contains('arrow-left')) {
            filmRow.scrollBy({ left: -filmRow.clientWidth })
        }else{
            filmRow.scrollBy({ left: filmRow.clientWidth })
        }
    })

})