let inp = document.querySelector("#list_inp")
let add = document.querySelector(".pushable")
let div_list = document.querySelector(".lists_div")
let compeleted_list = document.querySelector(".compeleted")
let clear = document.querySelector("#clear")
let inp_ch = document.querySelector("#_checkbox-26")
let mark = document.querySelector("#click_sound")
let trush = document.querySelector("#trush")
let back = document.querySelector("#back")
let my_day = document.querySelector("#my-day")
let important = document.querySelector("#important")
let boxes_important = document.querySelector(".important_parent")
let box_important = document.querySelector(".important")
let box_myday = document.querySelector(".box_myday")
let there = document.querySelector(".there_isnt")
my_day.style.backgroundColor = "#b8c4ff"

let x = 0
let y = 0



// function
function f() {
    div.remove()
}
// function


my_day.addEventListener("click", function () {
    important.style.backgroundColor = ""
    my_day.style.backgroundColor = "#b8c4ff"
    box_myday.style.display = "block"
    boxes_important.style.display = "none"
})

important.addEventListener("click", function () {
    my_day.style.backgroundColor = ""
    important.style.backgroundColor = "#b8c4ff"
    box_myday.style.display = "none"
    boxes_important.style.display = "block"
    if (y > 0) {
        there.style.display = "none"
    } else {
        there.style.display = "flex"
    }
})

inp_ch.addEventListener("click", function () {

})

inp.addEventListener("keydown", function (event) {

    if (event.code === "Enter" || event.code === "NumpadEnter") {
        add.click()
    }
})

add.addEventListener("click", function (event) {
    event.preventDefault()

    if (inp.value.length == "") return null
    const list = inp.value
    const svgNS = "http://www.w3.org/2000/svg";
    const svg_star = "http://www.w3.org/2000/svg";
    const star_fillNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    const svg_starNs = document.createElementNS(svg_star, "svg");
    const star_fill = document.createElementNS(star_fillNS, "svg");
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    svg.setAttribute("viewBox", "0 0 24 24");


    svg_starNs.setAttribute("width", "30");
    svg_starNs.setAttribute("height", "30");
    svg_starNs.setAttribute("viewBox", "0 0 24 24");

    star_fill.setAttribute("width", "30");
    star_fill.setAttribute("height", "30");
    star_fill.setAttribute("viewBox", "0 0 24 24");


    const path1 = document.createElementNS(svgNS, "path");
    const path_star = document.createElementNS(svg_star, "path");
    const path_star_fill = document.createElementNS(star_fillNS, "path");
    path1.setAttribute("fill", "currentColor");
    path1.setAttribute("d", "M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6z");

    path_star.setAttribute("fill", "currentColor");
    path_star.setAttribute("d", "m8.85 16.825l3.15-1.9l3.15 1.925l-.825-3.6l2.775-2.4l-3.65-.325l-1.45-3.4l-1.45 3.375l-3.65.325l2.775 2.425zm3.15.45l-4.15 2.5q-.275.175-.575.15t-.525-.2t-.35-.437t-.05-.588l1.1-4.725L3.775 10.8q-.25-.225-.312-.513t.037-.562t.3-.45t.55-.225l4.85-.425l1.875-4.45q.125-.3.388-.45t.537-.15t.537.15t.388.45l1.875 4.45l4.85.425q.35.05.55.225t.3.45t.038.563t-.313.512l-3.675 3.175l1.1 4.725q.075.325-.05.588t-.35.437t-.525.2t-.575-.15zm0-5.025");

    path_star_fill.setAttribute("fill", "currentColor");
    path_star_fill.setAttribute("d", "m12 17.275l-4.15 2.5q-.275.175-.575.15t-.525-.2t-.35-.437t-.05-.588l1.1-4.725L3.775 10.8q-.25-.225-.312-.513t.037-.562t.3-.45t.55-.225l4.85-.425l1.875-4.45q.125-.3.388-.45t.537-.15t.537.15t.388.45l1.875 4.45l4.85.425q.35.05.55.225t.3.45t.038.563t-.313.512l-3.675 3.175l1.1 4.725q.075.325-.05.588t-.35.437t-.525.2t-.575-.15z");


    svg.appendChild(path1)
    svg_starNs.appendChild(path_star)
    star_fill.append(path_star_fill)
    svg.style.color = "red"
    svg_starNs.style.color = "blue"
    star_fill.style.color = "blue"
    star_fill.style.display = "none"
    const div = document.createElement("div")
    const check = document.createElement("div")
    const div_left = document.createElement("div")
    const svg_div = document.createElement("div")
    svg_div.setAttribute("class", "svg_styles")
    div.setAttribute("class", "js_div")
    check.setAttribute("class", "checkbox-wrapper")
    const check_box = document.createElement("input")
    const label = document.createElement("label")
    const check2 = document.createElement("div")
    check_box.setAttribute("id", "_checkbox-26")
    check_box.setAttribute("type", "checkbox")
    label.setAttribute("for", "_checkbox-26")
    check2.setAttribute("class", "tick_mark")
    check.append(check_box)
    label.append(check2)
    check.append(label)
    const li_div = document.createElement("p")
    li_div.textContent = list
    li_div.style.position = "relative"
    const hr = document.createElement("hr")
    hr.style.width = "55%"
    hr.style.marginLeft = "40px"
    hr.style.display = "none"
    hr.style.position = "absolute"
    div_left.setAttribute("class", "js_div")
    div_left.style.marginInline = "0px"
    div_left.style.paddingInline = "0px"
    div_left.append(check)
    div_left.append(li_div)
    div.append(div_left)
    div.append(hr)
    svg_div.append(star_fill, svg_starNs, svg)
    div.append(svg_div)
    div_list.append(div)
    inp.value = ""
    check.addEventListener("click", function () {
        hr.style.display = "flex"
        label.style.backgroundColor = "red"
        compeleted_list.style.display = "flex"
        const compelete_box = document.createElement("div")
        compelete_box.append(div)
        compeleted_list.append(compelete_box)
        mark.currentTime = 0.2
        mark.play()
        setTimeout(1000, f)
        x++
        star_fill.style.display = "none"
        svg_starNs.style.display = "none"
        y--
        if (y > 0) {
            there.style.display = "none"
        } else {
            there.style.display = "flex"
        }

    })
    back.addEventListener("click", function () {
        hr.style.display = "none"
        label.style.backgroundColor = "#4158D0"
    })

    svg_starNs.addEventListener("click", function () {
        star_fill.style.display = "block"
        svg_starNs.style.display = "none"
        y++
        box_important.appendChild(div)
    })

    star_fill.addEventListener("click", function () {
        star_fill.style.display = "none"
        svg_starNs.style.display = "block"
        y--
        div_list.append(div)
        if (y > 0) {
            there.style.display = "none"
        } else {
            there.style.display = "flex"
        }
    })

    svg.addEventListener("click", function () {
        div.remove()
        y--
        if (y > 0) {
            there.style.display = "none"
        } else {
            there.style.display = "flex"
        }
        if (hr.style.display == "flex" && label.style.backgroundColor == "red") {
            x--

            if (x == 0) {
                compeleted_list.style.display = "none"
            }

        }


    })
})




clear.addEventListener("click", function () {
    inp.value = ""
    trush.currentTime = 0.5
    trush.play()
})