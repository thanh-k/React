import HomePage from "../pages/frontend/home/index.jsx";
import ProductPage from "../pages/frontend/product/index.jsx";
import ProductDetail from "../pages/frontend/product/detail.jsx";
import IntroducePage from "../pages/frontend/introduce/index.jsx";
import ContactPage from "../pages/frontend/contact/index.jsx";
import PostPage from "../pages/frontend/post/index.jsx";
import PostDetail from "../pages/frontend/post/detail.jsx";
import CartPage from "../pages/frontend/cart/index.jsx";
import CheckoutPage from "../pages/frontend/cart/checkout.jsx";
import ProfilePage from "../pages/frontend/user/profile.jsx";
import CategoryProductPage from "../components/jsx/CategoryProductPage";
import BrandProductPage from '../components/jsx//BrandProductPage';
import SearchResultPage from "../components/jsx/SearchResultPage.jsx";
import DirectionsPage from '../pages/frontend/map/index.jsx';

const siteRoutes = [   
    {
        index: true,
        element: HomePage
    },
    // Trang giới thiệu
    {
        path: "gioi-thieu",
        element: IntroducePage
    },
    // Trang liên hệ
    {
        path: "lien-he",
        element: ContactPage
    },
    // Các trang sản phẩm
    {
        path: "san-pham",
        element: ProductPage
    },
    // Trang chi tiết sản phẩm
    {
        path: "san-pham/:slug", 
        element: ProductDetail
    },
    // Sản phẩm theo danh mục
    { 
        path: "danh-muc/:slug", 
        element: CategoryProductPage 
    },
    //sản phẩm theo thương hiệu
    {
    path: "thuong-hieu/:id", 
    element: BrandProductPage
    },
    // Các trang bài viết/tin tức
    {
        path: "bai-viet",
        element: PostPage
    },
     // Trang chi tiết bài viết
    {
        path: "bai-viet/:id", 
        element: PostDetail
    },
    //map
    {
        path: "chi-duong",
        element: DirectionsPage
    },
    //tìm kiếm
    {
        path: "tim-kiem",
        element: SearchResultPage,
    },
    // Các trang giỏ hàng và thanh toán
    {
        path: "gio-hang",
        element: CartPage
    },
    {
        path: "thanh-toan",
        element: CheckoutPage
    },
    // Các trang người dùng
    {
        path: "ho-so",
        element: ProfilePage
    },
];

export default siteRoutes;