// 효과음 하나 처음부터 재생
function sfx_play(name) {
  let sfx = $(".sfx-" + name).get(0);
  sfx.currentTime = 0;
  sfx.play();
}

// 집게 위치 : 1 고양이 / 2 토끼 / 3 곰 / 4 출발
let claw_pos = 4;

// 0 아직 안 누름, 1 이미 누름
let drop_state = 0;

// 뽑기 진행 중 조작 방지
function is_locked() {
  return drop_state == 1 ||
    $(".lock").css("visibility") == "visible";
}

function claw_move() {
  sfx_play("move");

  // 이전 장면 다 지우기
  $(".world").removeClass("play-cat play-rabbit play-bear on-cat on-rabbit on-bear");
  drop_state = 0;

  if (claw_pos == 1) {
    $(".claw").css("left", "22px");
    $(".world").addClass("on-cat");
  } else if (claw_pos == 2) {
    $(".claw").css("left", "150px");
    $(".world").addClass("on-rabbit");
  } else if (claw_pos == 3) {
    $(".claw").css("left", "298px");
    $(".world").addClass("on-bear");
  } else if (claw_pos == 4) {
    $(".claw").css("left", "330px");
  }
}

// 지금 집게 위치에서 내리기
function claw_drop() {
  if (is_locked()) {
    return;
  }

  if (claw_pos == 1) {
    drop_state = 1;
    $(".world").removeClass("on-cat");
    $(".world").addClass("play-cat");
  } else if (claw_pos == 2) {
    drop_state = 1;
    $(".world").removeClass("on-rabbit");
    $(".world").addClass("play-rabbit");
  } else if (claw_pos == 3) {
    drop_state = 1;
    $(".world").removeClass("on-bear");
    $(".world").addClass("play-bear");
  }
}

// 인형에 마우스 올리면 집게가 따라옴
$(".cat").on("mouseenter", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos != 1) {
    claw_pos = 1;
    claw_move();
  }
});

$(".rabbit").on("mouseenter", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos != 2) {
    claw_pos = 2;
    claw_move();
  }
});

$(".bear").on("mouseenter", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos != 3) {
    claw_pos = 3;
    claw_move();
  }
});

// 인형 누르면 바로 내려옴
// 터치 화면은 마우스 올리기가 없어서 위치도 같이 맞춤
$(".cat").on("click", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos != 1) {
    claw_pos = 1;
    claw_move();
  }
  claw_drop();
});

$(".rabbit").on("click", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos != 2) {
    claw_pos = 2;
    claw_move();
  }
  claw_drop();
});

$(".bear").on("click", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos != 3) {
    claw_pos = 3;
    claw_move();
  }
  claw_drop();
});

// 조작부 버튼 : 왼쪽 / 오른쪽 / 내리기
$(".btn-left").on("click", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos == 4) {
    claw_pos = 3;
  } else if (claw_pos > 1) {
    claw_pos = claw_pos - 1;
  }
  claw_move();
});

$(".btn-right").on("click", function () {
  if (is_locked()) {
    return;
  }

  if (claw_pos < 3) {
    claw_pos = claw_pos + 1;
  }
  claw_move();
});

$(".btn-drop").on("click", function () {
  if (is_locked()) {
    return;
  }

  claw_drop();
});

// 창 크기에 맞춰 포스터 크기 맞추기
// 세로 탭, 메뉴 막대 있어도 잘리지 않게
function poster_fit() {
  let w = $(window).width() / 1512;
  let h = $(window).height() / 945;
  let s = w;

  if (h < w) {
    s = h;
  }

  $(".poster").css("zoom", s);

  // 남는 위아래 공간은 반씩 나눠서 가운데로
  let top = ($(window).height() - 945 * s) / 2 / s;
  $(".poster").css("margin-top", top + "px");
}

poster_fit();

$(window).on("resize", function () {
  poster_fit();
});

// 엔딩 카드 누르면 닫기
$(".end").on("click", function () {
  claw_pos = 4;
  claw_move();
});

// 장면 신호가 시작되면 그 효과음 재생
$(".cue").on("animationstart", function () {
  sfx_play($(this).attr("data-sound"));
});

// 버튼 딸깍
$(".btn-move, .btn-drop").on("mousedown", function () {
  if (is_locked()) {
    return;
  }

  sfx_play("click");
});

// 배경음 : 브라우저가 자동 재생을 막으면 첫 클릭 때 시작
$("body").on("click", function () {
  $(".bgm").get(0).play();
});