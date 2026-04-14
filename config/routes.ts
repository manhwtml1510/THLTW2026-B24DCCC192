import component from "@/locales/en-US/component";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/online-study',
		name: 'Online Study',
		component: './OnlineStudy',
		icon: 'ReadOutlined',
	},
	{
		path: '/travelapp',
		name: 'TravelApp',
		component: './TravelApp',
		icon: 'CarOutlined',
	},
	{
		path: '/clubmanagement',
		name: 'Quản lý CLB',
		component: './ClubManagement',
		icon: 'TeamOutlined',
	},
	{
		path: '/diploma',
		name: 'Diploma',
		component: './Diploma',
		icon: 'FileTextOutlined',
	},
	{
		path: '/booking',
		name: 'Booking',
		component: './BookingWeb',
		icon: 'CalendarOutlined',
	},
	{
		path: '/questionbank',
		name: 'Ngân hàng câu hỏi',
		component: './QuestionBank',
		icon: 'ReadOutlined',
	},
	{
		path:'/KeoBuaBao',
		name:'Game Kéo búa bao',
		component:'./KeoBuaBao',
		icon:'ScissorOutlined',
	},
	{
		path: '/studycheck',
		name: 'StudyCheck',
		component: './StudyCheck',
		icon: 'BookOutlined',
	},
	{
		path: '/RandomNum',
		name: 'Game đoán số',
		component: './RandomNum',
		icon: 'rocket',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/product',
		name: 'Quản lý sản phẩm',
		icon: 'ShopOutlined',
		component: './ProductManagement',
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
