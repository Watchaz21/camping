type NavLinks = {
  href: string;
  label: string;
};

//export คือการส่งออกตัวแปร ฟังก์ชัน หรือคลาสจากโมดูลหนึ่งไปยังอีกโมดูลหนึ่ง
//ถ้าไม่มี export จะไม่สามารถนำไปใช้ในไฟล์อื่นได้

export const links: NavLinks[] = [
  { href: "/", label: "Home" },
  { href: "/profile", label: "Profile" },
  { href: "/favorits", label: "Favorits" },
  { href: "/camp", label: "Camp" },
  { href: "/camp/create", label: "Create Landmark" },
  
];
