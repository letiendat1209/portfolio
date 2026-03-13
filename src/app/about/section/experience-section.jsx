"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    date: "2025",
    title: "Personal Blog Platform",
    position: "Frontend / Fullstack",
    description: [
      "• <strong>Hệ thống blog cá nhân:</strong> Tạo, chỉnh sửa, publish và archive bài viết.",
      "• <strong>Quy trình CMS:</strong> Draft → Published → Archived.",
      "• <strong>Phân quyền người dùng:</strong> Admin / User cho quản lý nội dung.",
      "• <strong>Tối ưu SEO:</strong> Metadata động, URL thân thiện.",
      "• <strong>UI/UX hiện đại:</strong> Responsive, dark mode, animation nhẹ.",
      "• <strong>Tối ưu hiệu năng:</strong> App Router, Server Components.",
    ],
    technologies:
      "Next.js 15, React 19, Tailwind CSS, Prisma, PostgreSQL, Zod, Zustand, JWT, Vercel, Render.",
    github: {
      url: "https://github.com/letiendat1209/blog",
      label: "blog",
    },
    demo: "https://owl-blog-fe.onrender.com/",
  },
  {
    date: "21/05/2024 - 30/07/2024",
    title: "Multitenant Ecommerce Platform",
    position: "Fullstack Developer",
    description: [
      "• <strong>Kiến trúc đa người thuê (Multi-tenant):</strong> Mỗi merchant có workspace riêng, dữ liệu tách biệt.",
      "• <strong>Tự động tính phí nền tảng:</strong> Khấu trừ phần trăm doanh thu qua Stripe Connect.",
      "• <strong>Hệ thống phân quyền (RBAC):</strong> Admin, Merchant, Customer.",
      "• <strong>Admin Dashboard:</strong> Quản lý người dùng, merchant, báo cáo.",
      "• <strong>Merchant Dashboard:</strong> Quản lý sản phẩm, đơn hàng, doanh thu.",
      "• <strong>Đánh giá & phản hồi sản phẩm.</strong>",
      "• <strong>Lịch sử đơn hàng:</strong> Theo dõi trạng thái mua hàng.",
      "• <strong>Tìm kiếm & lọc nâng cao:</strong> theo danh mục, tag, keyword.",
    ],
    technologies:
      "Next.js 15, React 19, Tailwind CSS, Radix UI, Payload CMS, MongoDB, Stripe Connect, React Query, tRPC, Zod, Zustand, JWT, Vercel, Render.",
    github: {
      url: "https://github.com/letiendat1209/multitenant-ecommerce",
      label: "multitenant-ecommerce",
    },
  },
];


export const ExperienceSection = () => {
  return (
    <motion.section
      className="pt-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
    >
      <div className="flex flex-wrap gap-y-2 items-center justify-between">
        <h1 className="mb-2 text-2xl font-bold dark:text-neutral-200">
          Dự án cá nhân
        </h1>
        <div className="px-5 py-5 w-full break-words">
          {experiences.map((exp, idx) => (
            <div
              key={exp.title}
              className="pb-10 border-l border-gray-300 last:border-l-0 dark:border-neutral-700"
            >
              <div className="relative flex flex-col justify-start pl-12">
                <div className="absolute top-0 left-0 z-40 flex items-center justify-center -translate-x-1/2 bg-white border rounded-full dark:bg-neutral-950 w-14 h-14 border-neutral-300 dark:border-neutral-700">
                  <img src="/about.svg" alt="project" className="w-8 h-8" />
                </div>
                <p className="text-sm uppercase text-neutral-400 dark:text-neutral-500 tracking-widest">
                  {exp.date}
                </p>
                <h3 className="my-1 text-lg font-bold dark:text-neutral-300">
                  {exp.title}
                </h3>
                <p className="mb-1 text-sm font-medium dark:text-neutral-300">
                  Vị trí: {exp.position}
                </p>
                <p className="mb-1 text-sm font-medium dark:text-neutral-300">
                  Chức năng:
                </p>
                <div className="ml-4 mb-1 text-md font-light">
                  {exp.description.map((desc, i) => (
                    <p key={i} dangerouslySetInnerHTML={{ __html: desc }} />
                  ))}
                  <div className="mb-1 text-sm">
                    <div>
                      <b className="font-medium dark:text-neutral-300">
                        Technologies:
                      </b>

                      <span className="font-light text-neutral-600 dark:text-neutral-400">
                        {exp.technologies}
                      </span>
                    </div>

                    <div className="mt-1">
                      <b className="font-medium dark:text-neutral-300">
                        Github:
                      </b>
                      <span className="font-light text-neutral-600 dark:text-neutral-400">
                        <a
                          href={exp.github.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-blue-600"
                        >
                          {" "}
                          {exp.github.url}
                        </a>
                      </span>
                    </div>

                    <div className="mt-1">
                      <b className="font-medium dark:text-neutral-300">Demo:</b>
                      <span className="font-light text-neutral-600 dark:text-neutral-400">
                        <a
                          href={exp.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-blue-600"
                        >
                          {" "}
                          {exp.demo}
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
