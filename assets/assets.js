import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

// 🖥️ Web Design (Sites)
import site1 from './public/site1.png'
import site2 from './public/site2.png'
import site3 from './public/site3.png'
import site4 from './public/site4.png'
import site5 from './public/site5.png'
import site6 from './public/site6.png'
import site7 from './public/site7.png'
import site8 from './public/site8.png'

// 📱 Mobile Apps
import app0 from './public/app0.png'
import app1 from './public/app1.png'
import app2 from './public/app2.png'
import app3 from './public/app3.png'
import app4 from './public/app4.png'
import app5 from './public/app5.png'
import app6 from './public/app6.png'
import app7 from './public/app7.png'
import app8 from './public/app8.png'
import app9 from './public/app9.png'
import app10 from './public/app10.png'

// 🎨 Branding Design
import brand1 from './public/brand1.png'
import brand2 from './public/brand2.png'
import brand3 from './public/brand3.png'
import brand4 from './public/brand4.png'
import brand5 from './public/brand5.png'
import brand6 from './public/brand6.png'
import brand7 from './public/brand7.png'
import brand8 from './public/brand8.png'
import brand9 from './public/brand9.png'
import brand10 from './public/brand10.png'

// 🛍️ Product Design
import prod1 from './public/prod1.png'
import prod2 from './public/prod2.png'
import prod3 from './public/prod3.png'
import prod4 from './public/prod4.png'
import prod5 from './public/prod5.png'
import prod6 from './public/prod6.png'
import prod7 from './public/prod7.png'
import prod8 from './public/prod8.png'
import prod9 from './public/prod9.png'
import prod10 from './public/prod10.png'



export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    site1,site2,site3,site4,site5,site6,site7,site8,app0, app1, app2, app3, app4, app5, app6, app7, app8, app9, app10,
  brand1, brand2, brand3, brand4, brand5, brand6, brand7, brand8, brand9, brand10,
  prod1, prod2, prod3, prod4, prod5, prod6, prod7, prod8, prod9, prod10,
};

export const workData = [
  {
    title: 'Graphics design',
    description: 'Web Design',
    bgImage: '/work-1.png',
    link: '/bento-grid-demo', // الصفحة الأولى
  },
  {
    title: 'Graphics design',
    description: 'Mobile App',
    bgImage: '/work-2.png',
    link: '/bento-grid-demo2', // الصفحة الثانية
  },
  {
    title: 'Graphics design',
    description: 'Products Design',
    bgImage: '/work-3.png',
    link: '/bento-grid-demo3', // الصفحة الثالثة
  },
  {
    title: 'Branding Design',
    description: 'Branding Design',
    bgImage: '/work-4.png',
    link: '/bento-grid-demo4', // الصفحة الرابعة
  },
];


export const serviceData = [
    { icon: assets.graphics_icon, title: 'Graphics design', description: 'Creative design solutions to enhance visual communication...', link: '' },
    { icon: assets.ui_icon, title: 'UI/UX design', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
    { icon: assets.web_icon, title: 'Web design', description: 'Web development is the process of building, programming...', link: '' },
    { icon: assets.mobile_icon, title: 'design Mobile app', description: 'Mobile app development involves creating software for mobile devices...', link: '' },
]

export const infoList = [
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Vocational Diploma in Graphic Design' },
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Tools', description: 'Photoshop illustator , in Design Adobe XD , Premere Pro' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];