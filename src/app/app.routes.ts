import { environment } from '../environments/environment';
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { WhyChooseRmComponent } from './components/why-choose-rm/why-choose-rm.component';
import { PricingPlansComponent } from './components/pricing-plans/pricing-plans.component';
import { AboutSushmitaComponent } from './components/about-sushmita/about-sushmita.component';
import { FaqComponent } from './components/faq/faq.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { RefundPolicyComponent } from './components/refund-policy/refund-policy.component';
import { DisclaimerComponent } from './components/disclaimer/disclaimer.component';
import { DosDontsComponent } from './components/dos-donts/dos-donts.component';
import { InvestorCharterComponent } from './components/investor-charter/investor-charter.component';
import { GrievanceRedressalComponent } from './components/grievance-redressal/grievance-redressal.component';
import { ComplianceAuditComponent } from './components/compliance-audit/compliance-audit.component';
import { ComplaintDataComponent } from './components/complaint-data/complaint-data.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { BlogsComponent } from './components/blogs/blogs.component';
import { ContactComponent } from './components/contact/contact.component';
import { BlogDetailsComponent } from './components/blog-details/blog-details.component';
import { AdminBlogs } from './components/admin-blogs/admin-blogs';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { MobileTermsCondition } from './components/terms-conditions/mobile-terms-condition/mobile-terms-condition';
import { researchAuthGuard, unauthenticatedOnlyGuard } from './guards/research-auth.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'features', component: WhyChooseRmComponent },
    { path: 'pricing', component: PricingPlansComponent },
    { path: 'about', component: AboutSushmitaComponent },
    { path: 'testimonials', component: TestimonialsComponent },
    { path: 'faq', component: FaqComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'mobile', loadComponent: () => import('./components/mobile-app/mobile-app.component').then(m => m.MobileAppComponent) },
    { path: 'complaint-data', component: ComplaintDataComponent },
    { path: 'compliance-audit', component: ComplianceAuditComponent },
    { path: 'grievance-redressal', component: GrievanceRedressalComponent },
    { path: 'investor-charter', component: InvestorCharterComponent },
    { path: 'dos-donts', component: DosDontsComponent },
    { path: 'disclaimer', component: DisclaimerComponent },
    { path: 'privacy-policy', component: PrivacyPolicyComponent },
    { path: 'refund-policy', component: RefundPolicyComponent },
    { path: 'terms-conditions', component: TermsConditionsComponent },
    { path: 'mobile-terms-condition', component: MobileTermsCondition },
    { path: 'blogs', component: BlogsComponent },
    { path: 'blogs/:slug', component: BlogDetailsComponent },
    { path: 'stock-market-analysis-and-nifty-updates', component: AdminBlogs },
    {
      path: 'admin/blogs',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/admin-blog-editor/admin-blog-editor.component').then(
          (component) => component.AdminBlogEditorComponent,
        ),
    },
    {
      path: 'login',
      canActivate: [unauthenticatedOnlyGuard],
      loadComponent: () =>
        import('./components/research-login/research-login.component').then(
          (component) => component.ResearchLoginComponent,
        ),
    },
    {
      path: 'research',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-library/research-library.component').then(
          (component) => component.ResearchLibraryComponent,
        ),
    },
    {
      path: 'research/report',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-report/research-report.component').then(
          (component) => component.ResearchReportComponent,
        ),
    },
    {
      path: 'research/plans',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-plans/research-plans.component').then(
          (component) => component.ResearchPlansComponent,
        ),
    },
    {
      path: 'research/products',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-products/research-products.component').then(
          (component) => component.ResearchProductsComponent,
        ),
    },
    {
      // Public: anyone can view a product's details; login is only required at "Buy".
      path: 'research/products/:id',
      loadComponent: () =>
        import('./components/research-product-detail/research-product-detail.component').then(
          (component) => component.ResearchProductDetailComponent,
        ),
    },
    ...(environment.production ? [] : [
      {
        path: 'research/test-payment',
        canActivate: [researchAuthGuard],
        loadComponent: () =>
          import(
            './components/research-test-payment/research-test-payment.component'
          ).then(
            (component) => component.ResearchTestPaymentComponent,
          ),
      }
    ]),
    {
      path: 'research/purchases',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-purchases/research-purchases.component').then(
          (component) => component.ResearchPurchasesComponent,
        ),
    },
    {
      path: 'research/cart',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-cart/research-cart.component').then(
          (component) => component.ResearchCartComponent,
        ),
    },
    {
      path: 'research/basket/:id',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-basket-overview/research-basket-overview.component').then(
          (component) => component.ResearchBasketOverviewComponent,
        ),
    },
    {
      path: 'share/research',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/research-report/research-report.component').then(
          (component) => component.ResearchReportComponent,
        ),
    },
    {
      path: 'share/post/:id',
      canActivate: [researchAuthGuard],
      loadComponent: () =>
        import('./components/shared-post/shared-post.component').then(
          (component) => component.SharedPostComponent,
        ),
    },

    // Blog Redirects (Old to New)
    { path: 'top-share-market-advisory-services-india-2025-e', redirectTo: 'best-share-market-advisory-services', pathMatch: 'full' },
    { path: 'best-free-intraday-tips-2025-smart-strategies-safe-practices', redirectTo: 'free-intraday-tips-for-beginners', pathMatch: 'full' },
    { path: 'why-stock-advisory-is-your-edge-in-2025-trends-risks-smart-selection', redirectTo: 'stock-advisory-guide', pathMatch: 'full' },
    { path: 'stock-market-advisory-2025-trends-insights-how-to-choose', redirectTo: 'stock-market-advisory-guide', pathMatch: 'full' },
    { path: 'how-to-choose-a-stock-market-advisory-company-in-2025', redirectTo: 'stock-market-advisory-company-guide', pathMatch: 'full' },
    { path: 'top-share-market-advisory-in-2025-tips-strategic-insights', redirectTo: 'top-share-market-advisory-for-tips-strategic-insights', pathMatch: 'full' },
    { path: 'best-stock-advisory-in-india-2025-key-trends-insights', redirectTo: 'choosing-best-stock-advisory-in-india', pathMatch: 'full' },
    { path: 'top-advisory-company-in-india-2025-insights-trends-and-guid', redirectTo: 'top-advisory-company-in-india-guide', pathMatch: 'full' },
    { path: 'daily-trading-tips-for-2025-trends', redirectTo: 'daily-trading-tips-for-strategies-and-risk-management', pathMatch: 'full' },
    { path: 'best-trading-tips-for-2025-smart-strategies-trends-discipline', redirectTo: 'best-trading-tips', pathMatch: 'full' },
    { path: 'stock-market-tips-2025-proven-strategies-for-smarter-investing', redirectTo: 'top-10-best-stock-market-tips-for-smarter-investing', pathMatch: 'full' },

    // Root-level Blog Detail Catch-all
    { path: 'blog/:slug', redirectTo: ':slug', pathMatch: 'full' },
    { path: 'admin/blog-details/:slug', redirectTo: ':slug', pathMatch: 'full' },
    { path: ':slug', component: BlogDetailsComponent },

    { path: '**', redirectTo: '' }
];
