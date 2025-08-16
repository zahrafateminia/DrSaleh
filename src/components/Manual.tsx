import React, { useEffect, useState } from 'react';

interface DropdownToggleElement extends Element {
  _dropdownHandler?: EventListener;
}

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const dropdownToggles = document.querySelectorAll('.nav-link.dropdown-toggle');

    dropdownToggles.forEach((toggle) => {
      const el = toggle as DropdownToggleElement;

      const handler = (e: Event) => {
        e.preventDefault();
        const parent = el.closest('.nav-item');
        const menu = parent?.querySelector('.dropdown-menu');

        document.querySelectorAll('.dropdown-menu.show').forEach((m) => {
          if (m !== menu) m.classList.remove('show');
        });

        menu?.classList.toggle('show');
      };

      el.addEventListener('click', handler);
      el._dropdownHandler = handler;
    });

    return () => {
      dropdownToggles.forEach((toggle) => {
        const el = toggle as DropdownToggleElement;
        if (el._dropdownHandler) {
          el.removeEventListener('click', el._dropdownHandler);
        }
      });
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light" style={{ direction: "rtl" }}>
      <div className="container-fluid">
        <a href="/consulting-physiotherapy" className="btn btn-primary rounded-pill text-white py-2 px-4 flex-wrap flex-sm-shrink-0">
          مشاوره رایگان فیزیوتراپی
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navbarNavDropdown">
          <ul className="navbar-nav">
            <li className="nav-item"><a className="nav-link" href="/">صفحه نخست</a></li>
            <li className="nav-item"><a className="nav-link" href="/blog">مقالات</a></li>
            <li className="nav-item"><a className="nav-link" href="/about-us">درباره ما</a></li>
            <li className="nav-item"><a className="nav-link" href="/contact">ارتباط با ما</a></li>
            <li className="nav-item"><a href="/visit" className="nav-item nav-link">نوبت دهی</a></li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#">دسته بندی</a>
              <ul className="dropdown-menu" style={{ textAlign: "right" }}>
                <li><a className="dropdown-item" href="/category1">اختلالات اسکلتی عضلانی و بیماری‌ها</a></li>
                <li><a className="dropdown-item" href="/category2">ابزارها و تجهیزات فیزیوتراپی</a></li>
                <li><a className="dropdown-item" href="/category3">تکنیک های فیزیوتراپی</a></li>
                <li><a className="dropdown-item" href="/category4">فیزیوتراپی و پیشگیری از آسیب</a></li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="/patients">گزارش درمان برخی بیماران خاص</a>
              <ul className="dropdown-menu" style={{ textAlign: "right" }}>
                <li><a className="dropdown-item" href="/patient1">بیماری مبتلا به گیلن باره و آسیب نخاع</a></li>
                <li><a className="dropdown-item" href="/patient2">بیماری مبتلا به سکته مغزی و اختلال بلع</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
