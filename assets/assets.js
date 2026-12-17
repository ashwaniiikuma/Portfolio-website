import user_image from './user-image.jpeg';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import nodejs from './Node.js.png';
import express from './Express.png';
import javascript from './JavaScript.png';
import postman from './Postman (1).png';
import react from './React.png'
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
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
import nextjs_icon from './nextjs_icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import portfolio_img from './portfolio-img.jpeg';
import MySQL from './MySQL.png'
import vercel from './Vercel.png'
import GitHub from './GitHub.png'
import next from 'next';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    GitHub,
    MySQL,
    vercel,
    project_icon_dark,
    vscode,
    nodejs,
    nextjs_icon,
    express,
    git,
    javascript,
    mongodb,
    right_arrow_white,
    logo,
    postman,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    portfolio_img,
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
    react,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

    export const experienceData = [
    {
        title: 'Frontend project',
        description: 'Web Design',
        bgImage: '/work-1.png',
    },
    {
        title: 'Bitlinks - your trusted url shortner',
        description: 'Mobile App',
        bgImage: '/work-2.png',
    },
    {
        title: 'Bittree - your favorit link sharing site',
        description: 'Web Design',
        bgImage: '/work-3.png',
    },
    {
        title: 'UI/UX designing',
        description: 'UI/UX Design',
        bgImage: '/work-4.png',
    },
]

export const skillsData = [
  { 
    icon: assets.web_icon, 
    title: 'Web Design & Frontend', 
    description: 'Creating responsive, modern, and interactive website designs using React.js, Next.js, and Tailwind CSS.', 
    link: '/frontend' 
  },
  { 
    icon: assets.ui_icon, 
    title: 'UI/UX Design', 
    description: 'Designing intuitive user interfaces and smooth experiences to make web applications user-friendly.', 
    link: '/design' 
  },
  { 
    icon: assets.code_icon, 
    title: 'Backend Development', 
    description: 'Building secure server-side logic, RESTful APIs, and database architectures using Node.js & Express.js.', 
    link: '/backend'
  },
  { 
    icon: assets.project_icon, 
    title: 'Fullstack Integration', 
    description: 'Connecting MongoDB/MySQL databases with frontend interfaces and deploying web apps smoothly.', 
    link: '/fullstack'
  },
];

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Skills & Tools', description: 'HTML, CSS, JavaScript React.Js, Next.Js, Node.js, express.js, MongoDB, Mysql, GitHub, BootStrap, TypeScript, Prisma ORM,' ,  },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Polytechnic in Computer Science' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.javascript, assets.nextjs_icon,, assets.nodejs, assets.express, assets.react, assets.mongodb, assets.MySQL, assets.git, assets.GitHub, assets.postman, assets.vercel
];