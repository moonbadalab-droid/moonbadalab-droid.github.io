/* 한 줄 후기 미니 폼 — <div class="rv" data-page="..."></div> 를 채움 */
(function () {
  // 후기 모음 구글시트에 묶인 Apps Script 웹 앱 주소
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbx1yryMSUp7gN2k2FnkhybkmazO0QddMeNQIgxeOpz5WQetbv2LSphjUTZWvJBLJRlY7w/exec";

  Array.prototype.forEach.call(document.querySelectorAll(".rv[data-page]"), function (box, n) {
    var id = "rv" + n, stars = 5, picked = false;
    box.innerHTML =
      '<button class="rv-head" type="button" aria-expanded="false" aria-controls="' + id + '"><span>테스트가 어떠셨나요?</span><b>후기 남기기 →</b></button>' +
      '<div class="rv-body" id="' + id + '" hidden><form class="rv-form" novalidate>' +
      '<div class="rv-stars" role="group" aria-label="별점">' +
      [1, 2, 3, 4, 5].map(function (i) { return '<button class="on" type="button" aria-pressed="' + (i === 5) + '" aria-label="별점 ' + i + '점">★</button>'; }).join("") + '</div>' +
      '<textarea aria-label="후기" placeholder="편하게 남겨 주세요" maxlength="500" rows="3"></textarea><p class="rv-count">0 / 500</p>' +
      '<label class="rv-label" for="' + id + 'n">닉네임</label><input id="' + id + 'n" type="text" maxlength="20" autocomplete="off" placeholder="비워 두면 익명으로 남아요">' +
      '<p class="rv-msg" role="alert"></p><button class="rv-send ' + document.getElementById("btn-save-card").className + '" type="submit">보내기</button>' +
      '<p class="rv-note">소중한 후기는 마음경계 연구소에 큰 힘이 됩니다. 감사합니다.</p></form>' +
      '<p class="rv-done" tabindex="-1" hidden>후기 고마워요!</p></div>';

    function $(s) { return box.querySelector(s); }
    var head = $(".rv-head"), body = $(".rv-body"), form = $(".rv-form"), text = $("textarea"), msg = $(".rv-msg"), send = $(".rv-send"), done = $(".rv-done");
    var btns = Array.prototype.slice.call(box.querySelectorAll(".rv-stars button"));

    head.addEventListener("click", function () {
      body.hidden = !body.hidden;
      head.setAttribute("aria-expanded", String(!body.hidden));
    });
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        stars = i + 1; picked = true;
        btns.forEach(function (x, j) { x.classList.toggle("on", j < stars); x.setAttribute("aria-pressed", String(j + 1 === stars)); });
      });
    });
    text.addEventListener("input", function () {
      $(".rv-count").textContent = text.value.length + " / 500";
      msg.textContent = "";
      text.style.height = "auto"; text.style.height = text.scrollHeight + 2 + "px";
    });
    function thanks() { form.hidden = true; done.hidden = false; done.focus(); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!text.value.trim()) { msg.textContent = "후기를 입력해 주세요"; text.focus(); return; }
      if (!ENDPOINT) { thanks(); return; }
      send.disabled = true;
      fetch(ENDPOINT, { method: "POST", body: JSON.stringify({ page: box.dataset.page, stars: stars, picked: picked, text: text.value.trim(), name: $("input").value.trim() }) })
        .then(function (r) { return r.text(); })
        .then(function (t) { if (t !== "ok") throw 0; thanks(); }) // Apps Script는 실패해도 200을 줄 수 있어 본문으로 확인
        .catch(function () { msg.textContent = "전송되지 않았어요. 잠시 후 다시 눌러 주세요"; send.disabled = false; });
    });
  });
})();
