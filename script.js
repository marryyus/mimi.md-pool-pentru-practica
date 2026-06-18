document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.arrow-mob').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var frame = btn.closest('.frame-alg');
      if (!frame) return;
      frame.classList.toggle('open');
    });
  });

  var cuprins = document.querySelector('.cuprins-section');
  if (cuprins) {
    var w = window.innerWidth;
    var paddingRight;

    if (w < 300) paddingRight = '105%';
    else if (w < 350) paddingRight = '90%';
    else if (w < 400) paddingRight = '60%';
    else if (w < 450) paddingRight = '40%';
    else if (w < 500) paddingRight = '28%';
    else if (w < 550) paddingRight = '15%';
    else if (w < 600) paddingRight = '7%';
    else if (w < 650) paddingRight = '50%';
    else if (w < 700) paddingRight = '40%';
    else if (w < 750) paddingRight = '30%';
    else if (w < 768) paddingRight = '20%';

    if (paddingRight) {
      cuprins.style.overflowX = 'auto';
      cuprins.style.overflowY = 'hidden';
      cuprins.style.webkitOverflowScrolling = 'touch';
      cuprins.style.flexWrap = 'nowrap';
      cuprins.style.justifyContent = 'flex-start';
      cuprins.style.paddingLeft = '5%';
      cuprins.style.paddingRight = paddingRight;
      document.documentElement.style.overflowX = 'hidden';
      document.body.style.overflowX = 'hidden';
      cuprins.querySelectorAll('.cat-name').forEach(function (el) {
        el.style.flex = '0 0 auto';
        el.style.whiteSpace = 'nowrap';
      });
    }
  }


  const alergeniIcons = {
    lactoza: `
    <svg width="20" height="20" viewBox="0 0 11 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M0 9.56559C0.894495 7.23296 2.38532 4.58225 2.68349 2.46168H8.24924C8.5474 4.58225 9.93884 7.23296 10.8333 9.56559V24.6216C10.8333 25.3638 10.3364 26 9.64067 26H1.29205C0.59633 26 0 25.3638 0 24.6216V9.56559Z"
        fill="currentColor"/>
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M2.98165 0H7.85168C8.84557 0 8.84557 1.59043 7.85168 1.59043H2.98165C1.98777 1.59043 1.98777 0 2.98165 0Z"
        fill="currentColor"/>
    </svg>
  `,
    oua: `
    <svg width="20" height="20" viewBox="0 0 15 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.5 0C4.3019 0.0585946 -0.0446514 5.56746 0.000346552 12.0829C0.0403847 17.8066 3.97966 20.0194 7.5 19.9999C11.0203 20.0194 14.9597 17.8075 14.9997 12.0829C15.0446 5.56646 10.6981 0.0584996 7.5 0Z"
        fill="currentColor"/>
    </svg>
  `,
    crustacee: `
    <svg width="20" height="20" viewBox="0 0 23 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M22.0005 0H13.4026C11.0219 2.97818 12.6567 6.11499 13.7235 7.60241H14.7932C18.8421 6.23488 22.4827 4.60775 22.0005 0ZM12.4723 0H9.57046C7.1898 2.97818 8.82459 6.11499 9.89137 7.60241H12.8333C11.746 5.85265 10.5979 2.92114 12.4723 0ZM8.48612 0H5.93151C5.93151 0 5.37585 0.0869391 4.60462 0.398393C3.35121 4.06568 6.46344 6.73821 7.66547 7.60698L7.86186 7.60241H8.83325C7.74566 5.85265 6.6117 2.92114 8.48612 0ZM3.33325 1C2.14845 1.78641 0.861603 3.8488 0.333252 6C1.01344 8.93609 3.60677 9.47784 5.45583 9.93633C5.50525 9.00014 6.19813 8.07584 6.73298 7.70734C5.28969 6.50423 2.78897 4.22802 3.33325 1ZM0 7.70734C0.00325139 10.645 1.43711 12.5158 3.06411 13.6948C4.68623 13.6006 6.11846 12.9264 7.04934 12.3645C6.55285 12.0994 5.64148 11.0811 5.33325 10.5C3.66789 10.1583 1.43711 9.89728 0 7.70734ZM3.83325 14.5C5.47293 15.2983 7.65442 15.5944 7.65442 15.5944H10.3544C11.4514 14.664 12.1426 13.5045 12.5113 12.7464H7.86186C7.16118 13.2513 5.62152 14.0745 3.83325 14.5ZM11.3333 15.5944H15.724C15.724 15.5944 19.1728 17.5342 20.9659 17.8264C22.7587 18.1168 23 17.9551 23 17.9551C22.6407 13.9944 19.8195 12.5338 15.8278 12.7464H13.4026C13.1343 13.3681 12.2976 14.5142 11.3333 15.5944ZM16.5063 1.39426C17.1496 1.39426 17.5548 1.86377 17.5548 2.44771C17.5548 2.96668 17.2473 3.5 16.5063 3.5C15.8333 3.5 15.3916 3 15.3916 2.44771C15.3916 1.75281 15.8856 1.39426 16.5063 1.39426Z"
        fill="currentColor"/>
    </svg>
  `,
    peste: `
    <svg width="20" height="20" viewBox="0 0 23 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.4288 4.10689C14.2518 4.68942 15.0793 5.22295 15.8463 5.83309C16.6114 6.44234 17.316 7.12908 18.0713 7.80334C18.2254 7.66172 18.3626 7.54326 18.4908 7.41499C19.3406 6.56613 20.2224 5.75472 21.2155 5.07412C21.3918 4.95298 21.5815 4.84788 21.773 4.75167C22.0403 4.61896 22.3137 4.61005 22.5515 4.81402C22.7813 5.01087 22.8348 5.26115 22.7804 5.56401C22.629 6.41018 22.4865 7.25815 22.3654 8.10874C22.1311 9.75834 22.3146 11.3911 22.613 13.0149C22.6575 13.2563 22.7181 13.4959 22.7493 13.7399C22.7893 14.0552 22.7671 14.3705 22.4713 14.5665C22.1712 14.7642 21.8425 14.8239 21.5183 14.6155C21.1958 14.4079 20.8574 14.2147 20.5715 13.9635C19.8794 13.3551 19.214 12.7156 18.538 12.0894C18.4044 11.9656 18.269 11.8427 18.1006 11.6877C17.9278 11.8142 17.7568 11.913 17.6178 12.0458C16.4065 13.2019 15.0259 14.1149 13.5481 14.889C13.3459 14.995 13.1535 15.1197 12.9255 15.2542C12.9665 15.4002 12.9976 15.5303 13.0404 15.6568C13.28 16.3702 13.5285 17.081 13.7601 17.798C13.8598 18.1071 13.834 18.4162 13.5864 18.6549C13.3325 18.8998 13.0208 18.9568 12.6885 18.8375C12.5158 18.7751 12.3376 18.711 12.1862 18.6112C11.7382 18.3146 11.275 18.0323 10.867 17.6858C10.2239 17.1389 9.61203 16.5537 9.00544 15.9649C8.77386 15.7405 8.52534 15.6015 8.21181 15.5392C7.6097 15.4207 7.00578 15.3049 6.41525 15.1419C5.51919 14.8943 4.69705 14.4765 3.93915 13.9386C2.82043 13.144 1.77472 12.264 0.835997 11.2611C0.520688 10.9244 0.231214 10.5681 0.0762272 10.1184C-0.0716315 9.68903 0.00229786 9.30246 0.240118 8.93371C0.281981 8.86957 0.325627 8.80544 0.375506 8.74666C1.99661 6.81827 3.81089 5.13661 6.21858 4.22817C6.73429 4.0331 7.26873 3.87991 7.80315 3.74451C8.07215 3.67682 8.27611 3.55301 8.46227 3.35705C8.9299 2.86806 9.38328 2.36124 9.88919 1.91411C10.4637 1.40728 11.0765 0.942344 11.6964 0.489857C11.953 0.302808 12.2576 0.166521 12.5596 0.0614259C13.1973 -0.162143 13.7736 0.246694 13.811 0.928982C13.852 1.67005 13.7798 2.4031 13.6302 3.12903C13.5652 3.44434 13.5019 3.75965 13.4316 4.10704L13.4288 4.10689ZM5.08457 9.74953C5.61365 9.762 6.16589 9.24451 6.18815 8.71451C6.21042 8.18366 5.64748 7.61449 5.09882 7.6136C4.54924 7.61271 4.03619 8.12309 4.03352 8.67443C4.03085 9.22576 4.52876 9.73615 5.08368 9.74951L5.08457 9.74953Z"
        fill="currentColor"/>
    </svg>
  `,
    gluten: `
    <svg width="20" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.65499 5.53545H6.14505C6.1756 5.61206 6.19189 5.69372 6.19309 5.77632V7.3954C6.50188 6.97031 6.90509 6.62453 7.37022 6.38592C7.83536 6.14731 8.34941 6.02253 8.87097 6.02165H10.331C10.5084 6.02165 10.6786 6.09294 10.8041 6.21982C10.9295 6.34671 11 6.5188 11 6.69824V8.17429C11 9.0715 10.6476 9.93197 10.0203 10.5664C9.39296 11.2008 8.54214 11.5572 7.65499 11.5572H6.19309V13.3535C6.50292 12.9469 6.90066 12.6174 7.35582 12.3903C7.81099 12.1632 8.31151 12.0445 8.81905 12.0432H10.2789C10.4564 12.0432 10.6265 12.1145 10.752 12.2413C10.8775 12.3682 10.948 12.5403 10.948 12.7198V14.1962C10.948 15.0934 10.5955 15.9539 9.96822 16.5883C9.34091 17.2227 8.49009 17.5792 7.60294 17.5792H6.19309V19.3234C6.19309 19.5029 6.1226 19.6749 5.99714 19.8018C5.87168 19.9287 5.70151 20 5.52408 20C5.34665 20 5.17649 19.9287 5.05103 19.8018C4.92557 19.6749 4.85508 19.5029 4.85508 19.3234V17.5792H3.34501C2.45786 17.5792 1.60704 17.2227 0.979731 16.5883C0.35242 15.9539 0 15.0934 0 14.1962V12.7199C0 12.5405 0.0704841 12.3684 0.195946 12.2415C0.321408 12.1146 0.491572 12.0433 0.669002 12.0433H2.12903C2.66372 12.0437 3.19049 12.1741 3.66492 12.4235C4.13935 12.6729 4.54754 13.034 4.85508 13.4763V11.5572H3.39666C2.50951 11.5572 1.65869 11.2008 1.03138 10.5664C0.404067 9.93197 0.0516469 9.0715 0.0516469 8.17429V6.69824C0.0516469 6.5188 0.122131 6.34671 0.247593 6.21982C0.373055 6.09294 0.543219 6.02165 0.720649 6.02165H2.18095C2.70145 6.02259 3.21449 6.14691 3.67889 6.38464C4.1433 6.62237 4.54613 6.96688 4.85508 7.39053V5.77632C4.85628 5.69372 4.87256 5.61206 4.90312 5.53545H3.39706C2.50991 5.53545 1.65909 5.17904 1.03178 4.54461C0.404468 3.91018 0.0520482 3.04972 0.0520482 2.1525V0.67659C0.0520482 0.497147 0.122532 0.325054 0.247995 0.198169C0.373457 0.0712835 0.54362 0 0.72105 0H2.18095C3.0681 0 3.91891 0.356417 4.54623 0.990843C5.17354 1.62527 5.52596 2.48574 5.52596 3.38295C5.52596 2.48574 5.87838 1.62527 6.50569 0.990843C7.133 0.356417 7.98381 0 8.87097 0H10.331C10.5084 0 10.6786 0.0712835 10.8041 0.198169C10.9295 0.325054 11 0.497147 11 0.67659V2.1525C11 3.04972 10.6476 3.91018 10.0203 4.54461C9.39296 5.17904 8.54214 5.53545 7.65499 5.53545Z"
        fill="currentColor"/>
    </svg>
  `,
    nuci: `
    <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.07617 11.8551C11.5074 11.8551 13.9388 12.6342 14.8217 13.2829C13.4321 15.0449 10.9363 16.0339 8.0001 15.9991C5.06331 16.0337 2.56761 15.0453 1.17811 13.2834C2.06102 12.6348 4.49362 11.8551 7.92641 11.8551C7.97599 11.8551 8.02659 11.8551 8.07617 11.8551ZM10.756 2.30963C10.1862 1.86516 9.63596 1.39518 9.10023 0.905275L8.1938 0.0763924C8.08242 -0.0254673 7.91761 -0.0254673 7.80623 0.0764116L6.90272 0.902754C6.36704 1.39266 5.81681 1.86258 5.24698 2.30698C2.90571 4.13283 -0.0639114 7.0208 0.00431671 9.55837C-0.035696 10.667 0.203818 11.6565 0.666139 12.5084C1.94296 11.5605 4.82137 10.9096 7.92786 10.9096C7.97643 10.9093 8.02557 10.9093 8.07472 10.9096C11.179 10.9096 14.0568 11.5602 15.3337 12.508C15.7961 11.656 16.0357 10.6667 15.9957 9.55837C16.0643 7.02178 13.0969 4.13558 10.756 2.30963Z"
        fill="currentColor"/>
    </svg>
  `,
    sfecla: `
    <svg width="20" height="20" viewBox="0 0 14 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.48716 6.72251C4.93274 6.62277 5.38586 6.54618 5.83137 6.50018C5.36281 4.95916 4.62534 3.4028 3.62686 1.85404C3.39651 1.4937 2.9202 1.39396 2.55918 1.62404C2.20585 1.85404 2.10599 2.32953 2.33643 2.68213C3.21984 4.05448 3.88034 5.42668 4.31057 6.77603C4.37202 6.75303 4.42571 6.73785 4.48716 6.72251Z"
        fill="currentColor"/>
      <path d="M10.7396 2.15297C10.3786 1.92297 9.90239 2.02271 9.67196 2.38297C8.86543 3.63258 8.2279 4.89767 7.75934 6.16284C7.79929 4.80582 7.71564 2.44929 7.49818 0.673284C7.44449 0.251612 7.06043 -0.0473155 6.63789 0.00619854C6.21543 0.0599426 5.91594 0.443281 5.96955 0.864953C6.19246 2.60324 6.25898 4.74963 6.22311 6.46943C6.31858 6.46813 7.63567 6.33634 9.21877 6.64577C9.64116 5.50342 10.2249 4.35341 10.97 3.21106C11.1928 2.85839 11.0931 2.38297 10.7396 2.15297Z"
        fill="currentColor"/>
      <path d="M0.0551132 14.5526C0.385481 17.3357 2.07534 19.789 4.45643 20.9544C4.53332 20.9927 4.60245 21.0232 4.64078 21.0386C5.37825 21.445 5.7776 22.0891 5.86985 23.0091C5.91601 23.4615 6.06956 23.8218 6.3076 24.0442C6.53035 24.2742 6.76847 24.3354 6.89137 24.3508C6.9297 24.3584 6.9605 24.3584 6.99891 24.3584C7.03731 24.3584 7.0834 24.3584 7.12173 24.3508C7.52883 24.2896 8.04355 23.8908 8.12804 23.0014C8.22789 21.997 8.70413 21.3225 9.57979 20.9237C9.6258 20.9084 9.6566 20.8854 9.695 20.8623C11.6615 19.812 13.7199 17.466 13.9658 14.5219C14.273 10.7882 12.4986 8.23513 9.09587 7.53753C8.73485 7.46079 8.35079 7.40727 7.95137 7.37653C7.77471 7.35353 7.59036 7.34586 7.40601 7.3382C7.27543 7.3382 7.15245 7.33053 7.02195 7.33053C6.94506 7.33053 6.86833 7.3382 6.85296 7.3382C6.73006 7.3382 6.59941 7.3382 6.51491 7.34586C6.4381 7.35353 6.35353 7.35353 6.23071 7.3612C5.73912 7.39938 5.27056 7.47612 4.84034 7.57587C1.52222 8.35773 -0.352066 11.0948 0.0551132 14.5526Z"
        fill="currentColor"/>
    </svg>
  `,
    ciuperci: `
    <svg width="20" height="20" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.7451 15.98C13.9264 18.2868 12.103 20.2591 9.78916 20.2591C7.47529 20.2591 5.65194 18.2866 5.83323 15.98L6.24907 11.1266H13.3291L13.7451 15.98ZM17.7365 10.0337H1.90597C0.704654 10.0337 -0.223013 8.92478 0.0471071 7.75536C1.07782 3.31264 5.06213 0 9.82126 0C14.5804 0 18.5647 3.31242 19.5954 7.75877C19.8691 8.9281 18.9378 10.0337 17.7365 10.0337Z"
        fill="currentColor"/>
    </svg>
  `,
    rosii: `
    <svg width="20" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.9704 0.00104857C11.2776 0.0438089 9.9641 1.35476 9.8297 2.01363C9.8297 2.01363 9.01333 0.00978061 8.29975 0.326602C7.89551 0.505413 8.5933 1.45487 8.33632 3.22539C6.61562 2.01259 3.92627 2.45768 3.50526 3.68409C4.47185 3.34202 5.6282 3.32647 7.38549 4.3449C6.30919 4.91535 5.79625 6.0776 5.72508 6.72968C5.72508 6.72968 8.6555 5.0028 9.53017 4.95033C10.4908 4.89202 12.2134 6.22145 13.3175 6.41774C12.9795 5.63739 12.5456 4.8852 11.7135 4.25161C13.9313 2.98243 15.6539 3.74822 15.576 3.37115C15.4307 2.67728 12.5004 2.19429 10.9496 3.13306C11.1473 0.868761 12.444 0.434292 12.3293 0.198199C12.2572 0.0485432 12.1306 -0.00866878 11.9704 0.00104857ZM13.79 4.3139C13.5557 4.36249 13.3057 4.42954 13.0457 4.51506C13.4776 5.03887 13.786 5.59278 14.0173 6.12338C14.2545 6.66952 13.7791 7.25649 13.1841 7.15056C12.4053 7.0116 11.7006 6.59372 11.0246 6.24971C10.3475 5.90666 9.67845 5.68704 9.57962 5.69383C9.58753 5.69383 9.23864 5.77741 8.87098 5.93387C8.50333 6.09032 8.06746 6.30412 7.6573 6.51793C6.83697 6.94553 6.11747 7.36826 6.11747 7.36826C5.57982 7.68408 4.90576 7.26039 4.97299 6.64816C5.04415 5.999 5.36931 5.1827 6.00481 4.49564C5.9376 4.47038 5.87533 4.44608 5.81307 4.4247C3.21866 4.78911 0.144023 6.29249 0.00360032 11.3351C-0.179243 17.8713 6.65029 20.0347 9.52834 19.9996C12.5625 19.9617 19.0521 18.0531 18.9997 11.3351C18.9631 6.72094 16.3171 4.89231 13.79 4.3139Z"
        fill="currentColor"/>
    </svg>
  `,
    morcov: `
    <svg width="20" height="20" viewBox="0 0 9 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M6.89404 7.20297C7.20092 5.81655 7.76091 4.47286 8.46566 3.45299C8.58008 3.28909 8.58766 3.07847 8.48156 2.90587C8.37321 2.73563 8.19059 2.65408 7.99661 2.69526C7.41466 2.82827 6.91758 3.09273 6.49324 3.47123C6.35987 3.58683 6.19241 3.61929 6.03026 3.55436C5.86507 3.48785 5.75899 3.35167 5.7355 3.16877C5.58243 2.08877 5.30057 1.10535 4.91939 0.27635C4.8421 0.102155 4.68297 0.000797989 4.50036 1.79993e-05C4.32002 -0.00156508 4.16694 0.101372 4.08587 0.271607C3.70548 1.10298 3.42208 2.08797 3.27129 3.16562C3.24401 3.34457 3.13793 3.48392 2.97654 3.55122C2.81514 3.61377 2.64691 3.58368 2.51127 3.4657C2.08996 3.09039 1.59364 2.82672 1.01016 2.6953C0.817697 2.65254 0.632047 2.72935 0.526724 2.90433C0.418366 3.07456 0.422162 3.28597 0.538847 3.45541C1.23674 4.46495 1.79369 5.79277 2.10276 7.16883C2.13156 7.28444 2.19218 7.37153 2.29068 7.43013C2.38616 7.48872 2.49073 7.50139 2.59909 7.46892C3.19619 7.2868 3.82664 7.19497 4.46089 7.19733C5.12012 7.19733 5.78013 7.30265 6.40224 7.5077C6.50908 7.54175 6.61592 7.52828 6.71443 7.46969C6.8046 7.41031 6.86827 7.32332 6.89404 7.20297ZM8.93917 12.8508C9.24378 10.8302 8.37086 9.43503 7.06895 8.68273C6.59005 8.40876 6.05432 8.21797 5.49586 8.10946C5.15638 8.04294 4.80328 8.00971 4.45169 8.00811C4.1304 8.00811 3.80531 8.03424 3.48933 8.0857C2.90284 8.18705 2.34816 8.38185 1.85411 8.67165C0.58943 9.41354 -0.247102 10.7976 0.0658485 12.8475L0.186332 13.6385C0.217399 13.8373 0.38032 13.9869 0.574304 13.9869L4.17437 13.9829C4.39109 13.9829 4.56765 14.1674 4.56839 14.3947C4.56839 14.6211 4.39183 14.8056 4.17437 14.8064L0.822098 14.8064C0.703891 14.8048 0.60235 14.8571 0.527329 14.9481C0.447764 15.0439 0.416698 15.1572 0.44018 15.2783L1.26325 20.7433C1.29432 20.942 1.45344 21.0877 1.64742 21.0877H3.46753C3.68425 21.0877 3.85928 21.2706 3.85777 21.4955C3.85626 21.7203 3.68274 21.9048 3.46753 21.9032L1.90049 21.9032C1.78229 21.9048 1.67923 21.9555 1.60194 22.0489C1.52617 22.1439 1.4951 22.2572 1.51479 22.3791L1.85426 24.6025C2.08082 26.1204 2.6764 27.1243 3.39696 27.6286C3.74855 27.8741 4.13349 27.9976 4.51617 28C4.89807 28.0016 5.28073 27.8789 5.63538 27.6286C6.35525 27.1235 6.94856 26.1187 7.17807 24.6025L8.02597 18.9972C8.04113 18.8753 8.01233 18.7645 7.93504 18.6631C7.85775 18.5697 7.75697 18.5214 7.64027 18.5214L6.30436 18.5222C6.08765 18.5222 5.91108 18.3377 5.91034 18.1104C5.91034 17.884 6.08691 17.6995 6.30436 17.6987H7.8714C8.06539 17.6987 8.22602 17.5546 8.25557 17.3543L8.93917 12.8508Z"
        fill="currentColor"/>
    </svg>
  `,
    miere: `
    <svg width="20" height="20" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.9029 1.2627C17.9029 1.95883 17.3363 2.52539 16.6402 2.52539H2.68814C1.992 2.52539 1.42547 1.95883 1.42547 1.2627C1.42547 0.566528 1.992 0 2.68814 0H16.6402C17.3363 0 17.9029 0.566528 17.9029 1.2627Z"
        fill="currentColor"/>
      <path d="M18.0133 7.87381H17.9989C16.5394 7.87381 14.859 6.85598 14.2492 6.44789L13.2698 6.81759C10.9461 7.68659 8.38228 7.68659 6.05853 6.81759L5.07911 6.44789C4.46455 6.86078 2.77936 7.88342 1.31502 7.87381C0.580469 11.4939 0.868524 15.5892 2.14564 19.747C2.31366 20.5008 3.10586 21.1249 3.85003 21.1249H15.4783C16.2225 21.1249 17.0147 20.5008 17.1731 19.7854C18.4598 15.5892 18.7479 11.4939 18.0133 7.87381ZM9.16006 16.8423L6.99475 18.0906L4.82464 16.8423V14.3361L6.99475 13.0878L9.16006 14.3361V16.8423ZM7.49886 12.3101V9.80387L9.66417 8.55559L11.8295 9.80387V12.3101L9.66417 13.5583L7.49886 12.3101ZM14.4989 16.8423L12.3336 18.0906L10.1683 16.8423V14.3361L12.3336 13.0878L14.4989 14.3361V16.8423Z"
        fill="currentColor"/>
      <path d="M19.1128 6.27984C18.9543 6.60153 18.7287 6.78878 18.4022 6.87039C17.2307 7.16325 15.2575 5.99659 14.5901 5.52128L14.3837 5.37245L12.9337 5.91975C10.826 6.70714 8.50231 6.70714 6.39461 5.91975L4.94467 5.37245L4.73822 5.52128C4.07086 5.99659 2.0928 7.16325 0.926135 6.87039C0.599663 6.78878 0.374025 6.60153 0.21558 6.27984C-0.557393 4.7387 0.950135 3.57203 1.56469 3.17834C1.89597 3.37517 2.28005 3.48561 2.68814 3.48561H16.6402C17.0483 3.48561 17.4324 3.37517 17.7636 3.17834C18.3782 3.57203 19.8857 4.7387 19.1128 6.27984Z"
        fill="currentColor"/>
    </svg>
  `,
    telina: `
    <svg width="20" height="20" viewBox="0 0 13 27" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.8238 11.2963C12.1005 10.2785 12.8785 8.79963 13 7.18726C12.1679 7.03119 11.2984 7.17125 10.5585 7.59068C10.308 7.73276 9.99156 7.66745 9.81714 7.4379C9.64267 7.20841 9.66364 6.88488 9.86632 6.67998C10.6523 5.88565 11.0508 4.7639 10.8819 3.60564C10.0824 3.69645 9.32362 4.05433 8.74965 4.62146C8.56826 4.80064 8.29105 4.83924 8.06803 4.71614C7.84491 4.59305 7.72875 4.33763 7.78232 4.08784C8.09101 2.64898 7.66685 1.08182 6.5 0C5.33442 1.08066 4.90883 2.64802 5.21769 4.08784C5.27125 4.33763 5.15504 4.59305 4.93197 4.71614C4.7089 4.83913 4.43179 4.80064 4.25035 4.62146C3.67638 4.05433 2.91759 3.69639 2.11812 3.60564C1.94761 4.77504 2.35572 5.89264 3.13369 6.68009C3.33626 6.88498 3.35718 7.20852 3.18276 7.43795C3.00829 7.66745 2.69183 7.7327 2.44145 7.59068C1.70151 7.1713 0.832005 7.03098 0 7.18726C0.121597 8.79968 0.899511 10.2786 2.17617 11.2963C4.33069 13.0137 5.51735 15.6435 5.51735 18.3477V27H7.48271V18.3477C7.4826 15.6407 8.67142 13.012 10.8238 11.2963Z"
        fill="currentColor"/>
    </svg>
  `,
    mustar: `
    <svg width="20" height="20" viewBox="0 0 10 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.52148 7.20423H8.47836C9.31874 7.20423 10 7.87031 10 8.69192V27.2239C10 27.6526 9.64462 28 9.20623 28H0.793785C0.355382 28 0 27.6526 0 27.2239V8.69176C0 7.87015 0.681179 7.20423 1.52148 7.20423Z"
        fill="currentColor"/>
      <path d="M2.1423 5.13213C2.1423 4.66828 2.52689 4.29221 3.00132 4.29221H3.89207L4.60116 0H5.39886L6.10795 4.29221H6.99852C7.47107 4.29221 7.85772 4.67024 7.85772 5.13229V6.36032H2.1423V5.13213Z"
        fill="currentColor"/>
    </svg>
  `,
    usturoi: `
    <svg width="20" height="20" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.1925 13.2321C15.1976 11.8785 14.7443 10.563 13.9063 9.5C11.7106 6.81618 10.4896 3.46726 10.4426 0H9.08545C9.03874 3.46789 7.81758 6.81747 5.62142 9.5017C4.78392 10.5643 4.33071 11.8791 4.33556 13.2321C4.33556 16.4126 6.7709 19 9.76401 19C12.7571 19 15.1925 16.4126 15.1925 13.2321Z"
        fill="currentColor"/>
      <path d="M5.42867 19.0002C5.80545 18.9987 6.18091 18.9557 6.54828 18.872C5.57704 18.2879 4.77507 17.4603 4.22168 16.4712C3.66829 15.4821 3.38265 14.3657 3.393 13.2324C3.3883 11.7253 3.89403 10.2611 4.8278 9.07817C6.01912 7.59855 6.92542 5.91062 7.50064 4.10017C6.07228 6.16574 4.45663 7.1663 2.99231 8.06778L2.69951 8.24862C1.86461 8.78302 1.17901 9.52059 0.706902 10.3922C0.234798 11.2639 -0.00835391 12.2411 0.00021909 13.2324C0.00021909 16.4129 2.43556 19.0002 5.42867 19.0002Z"
        fill="currentColor"/>
      <path d="M16.806 8.24886L16.5129 8.06802C15.0486 7.16654 13.4326 6.16599 12.0045 4.10042C12.5797 5.91079 13.486 7.59862 14.6774 9.07808C15.6111 10.2611 16.1168 11.7255 16.1122 13.2326C16.1225 14.366 15.8369 15.4824 15.2835 16.4715C14.7301 17.4606 13.9281 18.2881 12.9569 18.8722C13.3243 18.9559 13.6997 18.999 14.0765 19.0005C17.0696 19.0005 19.505 16.4131 19.505 13.2326C19.5136 12.2414 19.2704 11.2642 18.7984 10.3926C18.3264 9.52092 17.6408 8.78333 16.806 8.24886Z"
        fill="currentColor"/>
    </svg>
  `,
    cacao: `
    <svg width="20" height="20" viewBox="0 0 14 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M6.78902 1.4602C6.53172 1.49369 6.15953 1.583 5.71315 1.74599L5.5468 0.635216C5.52287 0.475578 5.57433 0.313704 5.68802 0.192016C5.80171 0.0703326 5.96567 0 6.13921 0H7.86372C8.03725 0 8.20121 0.0703298 8.31491 0.192016C8.42859 0.313699 8.48005 0.475572 8.45612 0.635216L8.28977 1.74599C7.8434 1.583 7.47 1.49481 7.2139 1.4602C7.13013 1.44904 7.05952 1.44346 7.00208 1.44346C6.94464 1.44346 6.87403 1.44904 6.79025 1.4602H6.78902Z"
        fill="currentColor"/>
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M4.3583 22.592C0.0762124 18.3443 -0.179604 16.3561 0.0642642 11.1324C0.236596 7.44947 2.3297 5.11086 4.19409 3.82253C3.29653 5.30952 2.41692 7.6661 2.33674 11.1078C2.21348 16.3592 2.3346 18.4623 4.3583 22.592ZM9.80582 3.82253C11.6703 5.11081 13.7635 7.44861 13.9356 11.1324C14.1798 16.3558 13.9237 18.344 9.64161 22.592C11.6653 18.4638 11.7862 16.3592 11.6641 11.1078C11.5839 7.6661 10.7034 5.30949 9.80582 3.82253Z"
        fill="currentColor"/>
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M7.00072 24.9989C6.98875 24.9989 6.97679 25 6.96482 25C3.58988 18.9316 3.32434 17.2503 3.4668 11.1324C3.6116 4.95454 6.52325 2.56103 7.00066 2.56103C7.47807 2.56103 10.5391 4.95563 10.6837 11.1335C10.8261 17.2511 10.4113 18.9313 7.03651 25C7.02454 25 7.01269 25 7.00072 24.9989Z"
        fill="currentColor"/>
    </svg>
  `,
    iute: `
    <svg width="20" height="20" viewBox="0 0 26 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd"
        d="M13.4973 9.85296C12.8891 12.189 9.35407 20.0018 0.334421 23.037C-0.0933852 23.1809 -0.122888 23.6969 0.31754 23.7958C1.91482 24.1542 5.06248 24.3102 9.33372 21.8893C15.6671 18.2998 20.3258 11.6826 20.3006 10.134C20.288 9.38126 20.0434 9.03829 19.6951 8.89436C18.1326 8.24744 18.8501 9.10912 16.1181 7.51188C15.1814 6.96382 14.2351 7.01274 13.4958 9.85262L13.4973 9.85296ZM16.5317 6.37038C16.5317 6.37038 17.4962 6.45962 17.9094 5.58134C18.3226 4.70307 19.9321 2.09237 21.6113 0.722118C23.2906 -0.64813 24.9009 0.25809 25.0706 0.782611C25.2398 1.30626 25.0998 1.74802 24.4384 1.7453C23.7756 1.74223 22.7485 0.645748 21.8712 1.60584C20.994 2.56594 19.2132 4.58518 19.6322 7.82651C19.6322 7.82651 17.2169 7.53554 16.5317 6.37038Z"
        fill="currentColor"/>
    </svg>
  `
  };

  document.querySelectorAll('.produs-card[data-alergeni]').forEach(card => {
    const alergeniStr = card.getAttribute('data-alergeni');
    if (!alergeniStr) return;

    const alergeniList = alergeniStr.split(',').map(a => a.trim());

    const container = document.createElement('div');
    container.className = 'alergeni-prod';

    alergeniList.forEach(key => {
      if (alergeniIcons[key]) {
        const temp = document.createElement('div');
        temp.innerHTML = alergeniIcons[key].trim();
        const svg = temp.firstChild;
        if (svg) container.appendChild(svg);
      }
    });

    const wrapper = card.querySelector('.produs-image-wrapper');
    if (wrapper && container.children.length > 0) {
      wrapper.appendChild(container);
    }
  });

  document.querySelectorAll('.prod-card1[data-alergeni]').forEach(card => {
    const alergeniStr = card.getAttribute('data-alergeni');
    if (!alergeniStr) return;

    const alergeniList = alergeniStr.split(',').map(a => a.trim());

    const container = document.createElement('div');
    container.className = 'alergeni-card1';

    alergeniList.forEach(key => {
      if (alergeniIcons[key]) {
        const temp = document.createElement('div');
        temp.innerHTML = alergeniIcons[key].trim();
        const svg = temp.firstChild;
        if (svg) {
          svg.style.color = '#84644E';
          container.appendChild(svg);
        }
      }
    });

    const title = card.querySelector('.title-card1');
    if (title && container.children.length > 0) {
      title.after(container);
    }
  });




});

document.addEventListener('DOMContentLoaded', () => {
  const dropdown = document.querySelector('.language-dropdown');
  const trigger = document.querySelector('.language-selector');
  const menu = document.querySelector('.language-menu');
  const options = document.querySelectorAll('.language-menu .lang-option');

  if (!dropdown || !trigger || !menu) return;

  let isAnimating = false;
  let isOpen = false;

  function openMenu() {
    if (isAnimating || isOpen) return;
    isAnimating = true;
    isOpen = true;

    menu.style.display = 'flex';
    menu.style.overflow = 'hidden';

    const fullHeight = menu.scrollHeight;
    menu.style.height = '0px';

    void menu.offsetHeight;

    menu.style.transition = 'height 220ms ease-out, opacity 180ms ease-out';
    menu.style.height = fullHeight + 'px';
    menu.style.opacity = '1';

    menu.addEventListener('transitionend', function handler(e) {
      if (e.propertyName === 'height') {
        menu.style.height = 'auto';
        menu.style.overflow = 'visible';
        menu.removeEventListener('transitionend', handler);
        isAnimating = false;
      }
    });
  }

  function closeMenu() {
    if (isAnimating || !isOpen) return;
    isAnimating = true;
    isOpen = false;

    const fullHeight = menu.scrollHeight;
    menu.style.height = fullHeight + 'px';
    menu.style.overflow = 'hidden';

    void menu.offsetHeight;

    menu.style.transition = 'height 220ms ease-out, opacity 180ms ease-out';
    menu.style.height = '0px';
    menu.style.opacity = '0';

    menu.addEventListener('transitionend', function handler(e) {
      if (e.propertyName === 'height') {
        menu.style.display = 'none';
        menu.removeEventListener('transitionend', handler);
        isAnimating = false;
      }
    });
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  const langUrls = {
    ro: 'index.php',
    en: 'index_en.php',
    ru: 'index_ru.php'
  };

  options.forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.lang;
      const url = langUrls[code];
      if (url) window.location.href = url;
    });
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      closeMenu();
    }
  });
});



document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.cuprins-section .cat-name');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      if (!targetId) return;

      const section = document.getElementById(targetId);
      if (!section) return;

      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
});



document.addEventListener('DOMContentLoaded', function () {
  const cuprins = document.querySelector('.cuprins-section');
  if (!cuprins) return;

  let initialOffsetTop = cuprins.getBoundingClientRect().top + window.scrollY;
  let initialWidth = cuprins.offsetWidth;

  const placeholder = document.createElement('div');
  placeholder.style.height = cuprins.offsetHeight + 'px';
  placeholder.style.display = 'none';
  cuprins.parentNode.insertBefore(placeholder, cuprins);

  function updateSticky() {
    const scrollY = window.scrollY || window.pageYOffset;

    initialWidth = cuprins.parentElement.offsetWidth || cuprins.offsetWidth;

    if (scrollY >= initialOffsetTop) {
      cuprins.style.position = 'fixed';
      cuprins.style.top = '0';
      cuprins.style.left = '0';
      cuprins.style.right = '0';
      cuprins.style.width = initialWidth + 'px';
      cuprins.style.zIndex = '999';
      placeholder.style.display = 'block';
    } else {
      cuprins.style.position = '';
      cuprins.style.top = '';
      cuprins.style.left = '';
      cuprins.style.right = '';
      cuprins.style.width = '';
      cuprins.style.zIndex = '';
      placeholder.style.display = 'none';
    }
  }

  window.addEventListener('scroll', updateSticky, { passive: true });
  window.addEventListener('resize', function () {
    initialOffsetTop = cuprins.getBoundingClientRect().top + window.scrollY;
    placeholder.style.height = cuprins.offsetHeight + 'px';
    updateSticky();
  });

  updateSticky();
});


document.addEventListener('DOMContentLoaded', function () {
  const backBtn = document.getElementById('backToTop');
  if (!backBtn) return;

  function toggleBackBtn() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 200) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  }

  window.addEventListener('scroll', toggleBackBtn, { passive: true });
  toggleBackBtn();

  backBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});







document.addEventListener('DOMContentLoaded', async function () {
  try {
    const response = await fetch('update_excluded.php');
    if (!response.ok) throw new Error('Eroare server');
    const excludedIndexes = await response.json();

    if (!excludedIndexes || excludedIndexes.length === 0) return;

    let unavailableText = "MOMENTAN INDISPONIBIL";
    const currentPath = window.location.pathname;
    if (currentPath.includes('index_en.php')) unavailableText = "CURRENTLY UNAVAILABLE";
    else if (currentPath.includes('index_ru.php')) unavailableText = "ВРЕМЕННО НЕДОСТУПНО";

    if (!document.getElementById('stoplist-styles')) {
      const style = document.createElement('style');
      style.id = 'stoplist-styles';
      style.textContent = `
        .produs-card.stoplist-unavailable{
          pointer-events: none;
          position: relative;
        }
        .produs-card.stoplist-unavailable::before{
          content: "${unavailableText}";
          position: absolute;
          top: 20px;
          left: 0;
          right: 0;
          color: #FFF;
          text-align: center;
          font-family: Gotham, sans-serif;
          font-size: 14px;
          font-weight: 500;
          line-height: 140%;
          text-transform: uppercase;
          pointer-events: none;
          z-index: 20;
        }
        .produs-card.stoplist-unavailable .prod-title,
        .produs-card.stoplist-unavailable .prod-desc,
        .produs-card.stoplist-unavailable .gr,
        .produs-card.stoplist-unavailable .price,
        .produs-card.stoplist-unavailable .currency,
        .produs-card.stoplist-unavailable .vegan-card1,
        .prod-card1.stoplist-unavailable .title-card1,
        .prod-card1.stoplist-unavailable .desc-card1,
        .prod-card1.stoplist-unavailable .gr,
        .prod-card1.stoplist-unavailable .price,
        .prod-card1.stoplist-unavailable .currency,
        .prod-card1.stoplist-unavailable .vegan-card1,
        .prod-card1.stoplist-unavailable .alergeni-card1 svg,
        .bez-card.stoplist-unavailable .bez-title,
        .bez-card.stoplist-unavailable .gr-bez,
        .bez-card.stoplist-unavailable .price-bez,
        .bez-card.stoplist-unavailable .currency-bez {
          color: #A2A2A2 !important;
        }
          .prod-card1.stoplist-unavailable,
          .bez-card.stoplist-unavailable{
  border: 1px solid #A2A2A2 !important;
}

.bez-card.stoplist-unavailable img{
  filter: grayscale(100%);
  opacity: 0.6;
}
  .bez-card.stoplist-unavailable{
  pointer-events: none;
  position: relative;
}

.bez-card.stoplist-unavailable::before{
  content: "${unavailableText}";
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  font-family: Gotham, sans-serif;
  font-weight: 500;
  line-height: 140%;
  text-transform: uppercase;
  color: #000;         
  z-index: 50;
  pointer-events: none;

  bottom: 140px;        
  font-size: 10px;    
}







        @media (max-width: 1156px){
    .produs-card.stoplist-unavailable::before{
      font-size: 12px;
    }
      
  }
    @media (max-width: 1279px){
    
      .bez-card.stoplist-unavailable::before{
    bottom: 85px;      
    font-size: 9px;   
  }
  }

        @media (max-width: 767px){
    .produs-card.stoplist-unavailable::before{
      font-size: 10px;
    }
      .bez-card.stoplist-unavailable::before{
    bottom: 100px;     
    font-size: 8px;   
  }
  }
      `;



      document.head.appendChild(style);
    }

   
    document.querySelectorAll('[data-index]').forEach(el => {
      if (!excludedIndexes.includes(el.dataset.index)) return;
      const parent = el.parentElement;
      if (parent) {
        parent.appendChild(el);
      }
    });

    document.querySelectorAll('[data-index]').forEach(el => {
      if (!excludedIndexes.includes(el.dataset.index)) return;

      el.classList.add('stoplist-unavailable');







      if (el.classList.contains('produs-card')) {
        let wrapper = el.querySelector('.produs-image-wrapper');
        let img = wrapper ? wrapper.querySelector('img') : el.querySelector('img');
        if (!img) return;

        const src = img.getAttribute('src');

        if (wrapper) {
          wrapper.style.borderRadius = '4px 4px 0 0';
          wrapper.style.background = `linear-gradient(0deg, rgba(161, 161, 161, 0.55) 0%, rgba(161, 161, 161, 0.55) 100%),
linear-gradient(0deg, #000 0%, #000 100%),
url(${src}) lightgray 50% / cover no-repeat`;
          wrapper.style.backgroundBlendMode = 'normal, color, normal';
          img.style.visibility = 'hidden';
        } else {
          img.style.filter = 'grayscale(100%)';
          img.style.opacity = '0.6';
        }
      }

    });

  } catch (error) {
    console.error('Eroare stop list:', error);
  }
});














document.addEventListener("DOMContentLoaded", function () {
  let imgs = document.querySelectorAll(".produs-card img, .produs-image-wrapper img");
  imgs.forEach(img => {
    if (!img.hasAttribute("src") || img.getAttribute("src").trim() === "") {
      img.src = "img/np.jpg";
    }
  });
});



document.addEventListener("DOMContentLoaded", () => {
  let e = document.querySelectorAll(
    ".produs-card, .prod-card1,  .bez-card, .bauturi-item, .bauturi-item1, .wine-cont, .sectiune-meniu"
  );

  let t = () => {
    let t = 1 * window.innerHeight;
    e.forEach(e => {
      let i = e.getBoundingClientRect().top;
      i < t ? e.classList.add("show") : e.classList.remove("show");
    });
  };

  window.addEventListener("scroll", t);
  t();
});
