// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'
import Chip from '@mui/material/Chip'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Type Imports
import type { getDictionary } from '@/utils/getDictionary'
import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu'

// Component Imports
import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'

// import { GenerateVerticalMenu } from '@components/GenerateMenu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'

// Menu Data Imports
// import menuData from '@/data/navigation/verticalMenuData'

type RenderExpandIconProps = {
  open?: boolean
  transitionDuration?: VerticalMenuContextProps['transitionDuration']
}

type Props = {
  dictionary: Awaited<ReturnType<typeof getDictionary>>
  scrollMenu: (container: any, isPerfectScrollbar: boolean) => void
}

const RenderExpandIcon = ({ open, transitionDuration }: RenderExpandIconProps) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='ri-arrow-right-s-line' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ dictionary, scrollMenu }: Props) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const params = useParams()

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const { lang: locale } = params

  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
            className: 'bs-full overflow-y-auto overflow-x-hidden',
            onScroll: container => scrollMenu(container, false)
          }
        : {
            options: { wheelPropagation: false, suppressScrollX: true },
            onScrollY: container => scrollMenu(container, true)
          })}
    >
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}
      <Menu
        popoutMenuOffset={{ mainAxis: 17 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <SubMenu
          label={dictionary['navigation'].Insights}
          icon={<i className='ri-home-smile-line' />}
          // suffix={<Chip label='5' size='small' color='error' />}
        >
          <MenuItem href={`/${locale}/insights/overview`}>{dictionary['navigation'].Overview}</MenuItem>
          <MenuItem href={`/${locale}/insights/operations`}>{dictionary['navigation'].Operations}</MenuItem>
          <MenuItem href={`/${locale}/insights/financial`}>{dictionary['navigation'].Financial}</MenuItem>
          <MenuItem href={`/${locale}/insights/customers`}>{dictionary['navigation'].Customers}</MenuItem>
          {/* <MenuItem href={`/${locale}/dashboards/academy`}>{dictionary['navigation'].academy}</MenuItem> */}
        </SubMenu>

        {/* <SubMenu label={dictionary['navigation'].frontPages} icon={<i className='ri-file-copy-line' />}>
          <MenuItem href='/front-pages/landing-page' target='_blank'>
            {dictionary['navigation'].landing}
          </MenuItem>
          <MenuItem href='/front-pages/pricing' target='_blank'>
            {dictionary['navigation'].pricing}
          </MenuItem>
          <MenuItem href='/front-pages/payment' target='_blank'>
            {dictionary['navigation'].payment}
          </MenuItem>
          <MenuItem href='/front-pages/checkout' target='_blank'>
            {dictionary['navigation'].checkout}
          </MenuItem>
          <MenuItem href='/front-pages/help-center' target='_blank'>
            {dictionary['navigation'].helpCenter}
          </MenuItem>
        </SubMenu> */}

        <MenuSection label={dictionary['navigation'].operations}>
          <SubMenu label={dictionary['navigation'].Reservations} icon={<i className='ri-ticket-line' />}>
            <MenuItem href={`/${locale}/apps/reservations/overview`}>{dictionary['navigation'].Overview}</MenuItem>
            <MenuItem href={`/${locale}/apps/reservations/bookings`} 
            exactMatch={false}
            activeUrl='/apps/reservations/bookings'
            >{dictionary['navigation'].bookings}</MenuItem>
            
            <MenuItem href={`/${locale}/apps/reservations/calendar`} >
            {dictionary['navigation'].calendar}
          </MenuItem>
          
            <MenuItem href={`/${locale}/apps/reservations/ticketing-queue`}>{dictionary['navigation'].Ticketing_Queue}</MenuItem>
            <MenuItem href={`/${locale}/apps/reservations/cancellations-refunds`}>{dictionary['navigation'].Cancellations_and_Refunds}</MenuItem>
            <MenuItem href={`/${locale}/apps/reservations/failed-transactions`}>{dictionary['navigation'].Failed_Transactions}</MenuItem>

            {/* <SubMenu label={dictionary['navigation'].products}>
              <MenuItem href={`/${locale}/apps/reservations/products/list`}>{dictionary['navigation'].list}</MenuItem>
              <MenuItem href={`/${locale}/apps/reservations/products/add`}>{dictionary['navigation'].add}</MenuItem>
              <MenuItem href={`/${locale}/apps/reservations/products/category`}>
                {dictionary['navigation'].category}
              </MenuItem>
            </SubMenu> */}
            {/* <SubMenu label={dictionary['navigation'].orders}>
              <MenuItem href={`/${locale}/apps/reservations/orders/list`}>{dictionary['navigation'].list}</MenuItem>
              <MenuItem
                href={`/${locale}/apps/reservations/orders/details/5434`}
                exactMatch={false}
                activeUrl='/apps/reservations/orders/details'
              >
                {dictionary['navigation'].details}
              </MenuItem>
            </SubMenu> */}
            {/* <SubMenu label={dictionary['navigation'].customers}>
              <MenuItem href={`/${locale}/apps/reservations/customers/list`}>{dictionary['navigation'].list}</MenuItem>
              <MenuItem
                href={`/${locale}/apps/reservations/customers/details/879861`}
                exactMatch={false}
                activeUrl='/apps/reservations/customers/details'
              >
                {dictionary['navigation'].details}
              </MenuItem>
            </SubMenu> */}
            {/* <MenuItem href={`/${locale}/apps/reservations/manage-reviews`}>
              {dictionary['navigation'].manageReviews}
            </MenuItem> */}
            {/* <MenuItem href={`/${locale}/apps/reservations/referrals`}>{dictionary['navigation'].referrals}</MenuItem>
            <MenuItem href={`/${locale}/apps/reservations/settings`}>{dictionary['navigation'].settings}</MenuItem> */}
          </SubMenu>



          <SubMenu label={dictionary['navigation'].crm} icon={<i className='ri-user-line' />}>
          <MenuItem href={`/${locale}/apps/crm/passengers`}>{dictionary['navigation'].passengers}</MenuItem>
          <MenuItem href={`/${locale}/apps/crm/feedbacks`}>{dictionary['navigation'].feedbacks}</MenuItem>
          <MenuItem href={`/${locale}/apps/crm/chat`}>{dictionary['navigation'].chat}</MenuItem>
          </SubMenu>

          <SubMenu label={dictionary['navigation'].flight} icon={<i className='ri-plane-line' />}>
            <MenuItem href={`/${locale}/apps/flight/airports-cities`}>{dictionary['navigation'].Airports_Cities}</MenuItem>
            <MenuItem href={`/${locale}/apps/flight/route-management`}>{dictionary['navigation'].Route_Management}</MenuItem>
            {/* <MenuItem href={`/${locale}/apps/flight/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem> */}
            {/* <MenuItem href={`/${locale}/apps/flight/fleet`}>{dictionary['navigation'].fleet}</MenuItem> */}
          </SubMenu>

          
          {/* <SubMenu label={dictionary['navigation'].non_iata_partners} icon={<i className='ri-group-line' />}>
            <MenuItem href={`/${locale}/apps/academy/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
            <MenuItem href={`/${locale}/apps/academy/my-courses`}>{dictionary['navigation'].myCourses}</MenuItem>
            <MenuItem href={`/${locale}/apps/academy/course-details`}>
              {dictionary['navigation'].courseDetails}
            </MenuItem>
          </SubMenu> */}

        
          {/* <MenuItem
            href={`/${locale}/apps/email`}
            icon={<i className='ri-mail-open-line' />}
            exactMatch={false}
            activeUrl='/apps/email'
          >
            {dictionary['navigation'].email}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/chat`} icon={<i className='ri-wechat-line' />}>
            {dictionary['navigation'].chat}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/calendar`} icon={<i className='ri-calendar-line' />}>
            {dictionary['navigation'].calendar}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/kanban`} icon={<i className='ri-drag-drop-line' />}>
            {dictionary['navigation'].kanban}
          </MenuItem>
           */}
{/*      
          <SubMenu label={dictionary['navigation'].invoice} icon={<i className='ri-bill-line' />}>
            <MenuItem href={`/${locale}/apps/invoice/list`}>{dictionary['navigation'].list}</MenuItem>
            <MenuItem
              href={`/${locale}/apps/invoice/preview/4987`}
              exactMatch={false}
              activeUrl='/apps/invoice/preview'
            >
              {dictionary['navigation'].preview}
            </MenuItem>
            <MenuItem href={`/${locale}/apps/invoice/edit/4987`} exactMatch={false} activeUrl='/apps/invoice/edit'>
              {dictionary['navigation'].edit}
            </MenuItem>
            <MenuItem href={`/${locale}/apps/invoice/add`}>{dictionary['navigation'].add}</MenuItem>
          </SubMenu> */}
        
          {/* <SubMenu label={dictionary['navigation'].user} icon={<i className='ri-user-line' />}>
            <MenuItem href={`/${locale}/apps/user/list`} 
            exactMatch={false}
            activeUrl='/apps/user/list'
            >{dictionary['navigation'].list}</MenuItem>
            <MenuItem href={`/${locale}/apps/user/view`}>{dictionary['navigation'].view}</MenuItem>
          </SubMenu> */}
          {/* <SubMenu label={dictionary['navigation'].rolesPermissions} icon={<i className='ri-lock-2-line' />}>
            <MenuItem href={`/${locale}/apps/roles`}>{dictionary['navigation'].roles}</MenuItem>
            <MenuItem href={`/${locale}/apps/permissions`}>{dictionary['navigation'].permissions}</MenuItem>
          </SubMenu> */}
         
          {/* <SubMenu label={dictionary['navigation'].pages} icon={<i className='ri-layout-left-line' />}>
            <MenuItem href={`/${locale}/pages/user-profile`}>{dictionary['navigation'].userProfile}</MenuItem>
            <MenuItem href={`/${locale}/pages/account-settings`}>{dictionary['navigation'].accountSettings}</MenuItem>
            <MenuItem href={`/${locale}/pages/faq`}>{dictionary['navigation'].faq}</MenuItem>
            <MenuItem href={`/${locale}/pages/pricing`}>{dictionary['navigation'].pricing}</MenuItem>
            <SubMenu label={dictionary['navigation'].miscellaneous}>
              <MenuItem href={`/${locale}/pages/misc/coming-soon`} target='_blank'>
                {dictionary['navigation'].comingSoon}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/misc/under-maintenance`} target='_blank'>
                {dictionary['navigation'].underMaintenance}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/misc/404-not-found`} target='_blank'>
                {dictionary['navigation'].pageNotFound404}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/misc/401-not-authorized`} target='_blank'>
                {dictionary['navigation'].notAuthorized401}
              </MenuItem>
            </SubMenu>
          </SubMenu> */}
          {/* <SubMenu label={dictionary['navigation'].authPages} icon={<i className='ri-shield-keyhole-line' />}>
            <SubMenu label={dictionary['navigation'].login}>
              <MenuItem href={`/${locale}/pages/auth/login-v1`} target='_blank'>
                {dictionary['navigation'].loginV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/login-v2`} target='_blank'>
                {dictionary['navigation'].loginV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].register}>
              <MenuItem href={`/${locale}/pages/auth/register-v1`} target='_blank'>
                {dictionary['navigation'].registerV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/register-v2`} target='_blank'>
                {dictionary['navigation'].registerV2}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/register-multi-steps`} target='_blank'>
                {dictionary['navigation'].registerMultiSteps}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].verifyEmail}>
              <MenuItem href={`/${locale}/pages/auth/verify-email-v1`} target='_blank'>
                {dictionary['navigation'].verifyEmailV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/verify-email-v2`} target='_blank'>
                {dictionary['navigation'].verifyEmailV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].forgotPassword}>
              <MenuItem href={`/${locale}/pages/auth/forgot-password-v1`} target='_blank'>
                {dictionary['navigation'].forgotPasswordV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/forgot-password-v2`} target='_blank'>
                {dictionary['navigation'].forgotPasswordV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].resetPassword}>
              <MenuItem href={`/${locale}/pages/auth/reset-password-v1`} target='_blank'>
                {dictionary['navigation'].resetPasswordV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/reset-password-v2`} target='_blank'>
                {dictionary['navigation'].resetPasswordV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].twoSteps}>
              <MenuItem href={`/${locale}/pages/auth/two-steps-v1`} target='_blank'>
                {dictionary['navigation'].twoStepsV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/two-steps-v2`} target='_blank'>
                {dictionary['navigation'].twoStepsV2}
              </MenuItem>
            </SubMenu>
          </SubMenu> */}
          {/* <SubMenu label={dictionary['navigation'].wizardExamples} icon={<i className='ri-git-commit-line' />}>
            <MenuItem href={`/${locale}/pages/wizard-examples/checkout`}>{dictionary['navigation'].checkout}</MenuItem>
            <MenuItem href={`/${locale}/pages/wizard-examples/property-listing`}>
              {dictionary['navigation'].propertyListing}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/wizard-examples/create-deal`}>
              {dictionary['navigation'].createDeal}
            </MenuItem>
          </SubMenu> */}
          {/* <MenuItem href={`/${locale}/pages/dialog-examples`} icon={<i className='ri-tv-2-line' />}>
            {dictionary['navigation'].dialogExamples}
          </MenuItem> */}
          {/* <SubMenu label={dictionary['navigation'].widgetExamples} icon={<i className='ri-bar-chart-box-line' />}>
            <MenuItem href={`/${locale}/pages/widget-examples/basic`}>{dictionary['navigation'].basic}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/advanced`}>{dictionary['navigation'].advanced}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/statistics`}>
              {dictionary['navigation'].statistics}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/charts`}>{dictionary['navigation'].charts}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/gamification`}>
              {dictionary['navigation'].gamification}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/actions`}>{dictionary['navigation'].actions}</MenuItem>
          </SubMenu> */}
        </MenuSection>

        <MenuSection label={dictionary['navigation'].b2b}>

    
          <SubMenu label={dictionary['navigation'].non_iata_partners} icon={<i className='ri-group-line' />}>
            <MenuItem href={`/${locale}/b2b/non-iata/overview`}>{dictionary['navigation'].Overview}</MenuItem>
            <MenuItem href={`/${locale}/b2b/non-iata/agents`} 
            
            exactMatch={false}
            activeUrl='/b2b/non-iata/agents'
            >{dictionary['navigation'].agentsDirectory}</MenuItem>
            <MenuItem href={`/${locale}/b2b/non-iata/wallets`}>{dictionary['navigation'].agentWalletsCredit}</MenuItem>
            <MenuItem href={`/${locale}/b2b/non-iata/requests`}
            
            exactMatch={false}
            activeUrl='/b2b/non-iata/requests'
            >{dictionary['navigation'].agentRequests}</MenuItem>
            <MenuItem href={`/${locale}/b2b/non-iata/settings`}>{dictionary['navigation'].settings}</MenuItem>
            {/* <MenuItem href={`/${locale}/b2b/non-iata/course-details`}>
              {dictionary['navigation'].courseDetails}
            </MenuItem> */}
          </SubMenu>
          <SubMenu label={dictionary['navigation'].corporate_partners} icon={<i className='ri-group-line' />}>
            <MenuItem href={`/${locale}/b2b/corporate/overview`}>{dictionary['navigation'].Overview}</MenuItem>
            <MenuItem href={`/${locale}/b2b/corporate/partners`}
            
            exactMatch={false}
            activeUrl='/b2b/corporate/partners'
            >{dictionary['navigation'].corporate_directory}</MenuItem>
            <MenuItem href={`/${locale}/b2b/corporate/credit-usage`}>{dictionary['navigation'].creditDept}</MenuItem>
            <MenuItem href={`/${locale}/b2b/corporate/requests`}
            
            exactMatch={false}
            activeUrl='/b2b/corporate/requests'
            >{dictionary['navigation'].corporateRequests}</MenuItem>
            <MenuItem href={`/${locale}/b2b/corporate/settings`}>{dictionary['navigation'].settings}</MenuItem>
          </SubMenu>

          <SubMenu label={dictionary['navigation'].sales_agents} icon={<i className='ri-group-line' />}>
            <MenuItem href={`/${locale}/b2b/sales-agents/overview`}>{dictionary['navigation'].Overview}</MenuItem>
            {/* <MenuItem href={`/${locale}/b2b/sales-agents/agents`}>{dictionary['navigation'].sales_agents}</MenuItem> */}
            <MenuItem href={`/${locale}/b2b/sales-agents/requests`}
            
            exactMatch={false}
            activeUrl='/b2b/sales-agents/requests'
            >{dictionary['navigation'].salesAgentRequests}</MenuItem>
            <MenuItem href={`/${locale}/b2b/sales-agents/settings`}>{dictionary['navigation'].settings}</MenuItem>
          </SubMenu>
        </MenuSection>

        <MenuSection label={dictionary['navigation'].marketing}>
              <MenuItem icon={<i className='ri-home-smile-line' />} href={`/${locale}/marketing/overview`}>{dictionary['navigation'].Overview}</MenuItem>
              <MenuItem icon={<i className="ri-megaphone-line" />} href={`/${locale}/marketing/promo`}>{dictionary['navigation'].promo}</MenuItem>
              <MenuItem icon={<i className='ri-share-line' />} href={`/${locale}/marketing/referrals`}>{dictionary['navigation'].referrals}</MenuItem>
              <MenuItem icon={<i className='ri-settings-line' />} href={`/${locale}/marketing/settings`}>{dictionary['navigation'].settings}</MenuItem>
        </MenuSection>

        <MenuSection label={dictionary['navigation'].finance}>
          <SubMenu label={dictionary['navigation'].pricing} icon={<i className='ri-price-tag-3-line' />}>
           <MenuItem  href={`/${locale}/finance/overview`}>{dictionary['navigation'].Overview}</MenuItem>
              <MenuItem href={`/${locale}/finance/tax`}>{dictionary['navigation'].tax_management}</MenuItem>
              <MenuItem href={`/${locale}/finance/markup`}>{dictionary['navigation'].markup_and_commission}</MenuItem>
      
      </SubMenu>

      <SubMenu label={dictionary['navigation'].payments} icon={<i className='ri-money-dollar-circle-line' />}>
      
      <MenuItem href={`/${locale}/finance/payments/transactions`}>{dictionary['navigation'].transactions}</MenuItem>
      <MenuItem href={`/${locale}/finance/payments/invoice`}>{dictionary['navigation'].invoice}</MenuItem>
      <MenuItem href={`/${locale}/finance/payments/payment-gateways`}>{dictionary['navigation'].payment_gateways}</MenuItem>
      <MenuItem href={`/${locale}/finance/payments/currency-exchange`}>{dictionary['navigation'].currency_exchange}</MenuItem>
      </SubMenu>
           </MenuSection>
        
        <MenuSection label={dictionary['navigation'].internal}>
          <SubMenu label={dictionary['navigation'].users_and_access} icon={<i className='ri-user-line' />}>
         
          <MenuItem href={`/${locale}/internal/management/overview`}>{dictionary['navigation'].Overview}</MenuItem>
          <MenuItem href={`/${locale}/internal/management/users`}>{dictionary['navigation'].user}</MenuItem>
          <MenuItem href={`/${locale}/internal/management/roles`}>{dictionary['navigation'].roles}</MenuItem>
          <MenuItem href={`/${locale}/internal/management/permissions`}>{dictionary['navigation'].permissions}</MenuItem>
          </SubMenu>
        </MenuSection>

<MenuSection label={dictionary['navigation'].reports}>
  <SubMenu label={dictionary['navigation'].reports_and_analytics} icon={<i className='ri-bar-chart-2-line' />}>
  <MenuItem href={`/${locale}/reports/sales`}>{dictionary['navigation'].sales_and_revenue}</MenuItem>
  <MenuItem href={`/${locale}/reports/customers`}>{dictionary['navigation'].customer_reports}</MenuItem>
  <MenuItem href={`/${locale}/reports/bookings`}>{dictionary['navigation'].booking_reports}</MenuItem>
  <MenuItem href={`/${locale}/reports/b2b/overview`}>{dictionary['navigation'].b2b_reports}</MenuItem>
  </SubMenu>
</MenuSection>

<MenuSection label={dictionary['navigation'].system}>
  <SubMenu label={dictionary['navigation'].system_configurations} icon={<i className='ri-settings-line' />}>
  <MenuItem href={`/${locale}/system/settings/general`}>{dictionary['navigation'].app_settings}</MenuItem>
  <MenuItem href={`/${locale}/system/settings/branding`}>{dictionary['navigation'].branding}</MenuItem>
  <MenuItem href={`/${locale}/system/settings/content`}>{dictionary['navigation'].content_management}</MenuItem>
  </SubMenu>
  <SubMenu label={dictionary['navigation'].audit} icon={<i className='ri-shield-check-line' />}>
  <MenuItem href={`/${locale}/system/audit/health/overview`}>{dictionary['navigation'].Overview}</MenuItem>
  <MenuItem href={`/${locale}/system/audit/activity/logs`}>{dictionary['navigation'].activity_logs}</MenuItem>
  </SubMenu>
</MenuSection> 
{/*  Misc */}

        {/* <MenuSection label={dictionary['navigation'].formsAndTables}>
          <MenuItem href={`/${locale}/forms/form-layouts`} icon={<i className='ri-layout-4-line' />}>
            {dictionary['navigation'].formLayouts}
          </MenuItem>
          <MenuItem href={`/${locale}/forms/form-validation`} icon={<i className='ri-checkbox-multiple-line' />}>
            {dictionary['navigation'].formValidation}
          </MenuItem>
          <MenuItem href={`/${locale}/forms/form-wizard`} icon={<i className='ri-git-commit-line' />}>
            {dictionary['navigation'].formWizard}
          </MenuItem>
          <MenuItem href={`/${locale}/react-table`} icon={<i className='ri-table-alt-line' />}>
            {dictionary['navigation'].reactTable}
          </MenuItem>
          <MenuItem
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/form-elements`}
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-radio-button-line' />}
          >
            {dictionary['navigation'].formELements}
          </MenuItem>
          <MenuItem
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/mui-table`}
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-table-2' />}
          >
            {dictionary['navigation'].muiTables}
          </MenuItem>
        </MenuSection> */}

        {/* <MenuSection label={dictionary['navigation'].chartsMisc}>
          <SubMenu label={dictionary['navigation'].charts} icon={<i className='ri-bar-chart-2-line' />}>
            <MenuItem href={`/${locale}/charts/apex-charts`}>{dictionary['navigation'].apex}</MenuItem>
            <MenuItem href={`/${locale}/charts/recharts`}>{dictionary['navigation'].recharts}</MenuItem>
          </SubMenu>
          <MenuItem
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/foundation`}
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-pantone-line' />}
          >
            {dictionary['navigation'].foundation}
          </MenuItem>
          <MenuItem
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/components`}
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-toggle-line' />}
          >
            {dictionary['navigation'].components}
          </MenuItem>
          <MenuItem
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/menu-examples/overview`}
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-menu-search-line' />}
          >
            {dictionary['navigation'].menuExamples}
          </MenuItem>
          <MenuItem
            href='https://pixinvent.ticksy.com'
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-lifebuoy-line' />}
          >
            {dictionary['navigation'].raiseSupport}
          </MenuItem>
          <MenuItem
            href='https://demos.pixinvent.com/materialize-nextjs-admin-template/documentation'
            suffix={<i className='ri-external-link-line text-xl' />}
            target='_blank'
            icon={<i className='ri-book-line' />}
          >
            {dictionary['navigation'].documentation}
          </MenuItem>
          <SubMenu label={dictionary['navigation'].others} icon={<i className='ri-more-line' />}>
            <MenuItem suffix={<Chip label='New' size='small' color='info' />}>
              {dictionary['navigation'].itemWithBadge}
            </MenuItem>
            <MenuItem
              href='https://pixinvent.com'
              target='_blank'
              suffix={<i className='ri-external-link-line text-xl' />}
            >
              {dictionary['navigation'].externalLink}
            </MenuItem>
            <SubMenu label={dictionary['navigation'].menuLevels}>
              <MenuItem>{dictionary['navigation'].menuLevel2}</MenuItem>
              <SubMenu label={dictionary['navigation'].menuLevel2}>
                <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
                <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
              </SubMenu>
            </SubMenu>
            <MenuItem disabled>{dictionary['navigation'].disabledMenu}</MenuItem>
          </SubMenu>
        </MenuSection> */}
        <div className='mb-8'></div>
      </Menu>

      {/* <Menu
        popoutMenuOffset={{ mainAxis: 17 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <GenerateVerticalMenu menuData={menuData(dictionary, params)} />
      </Menu> */}
    </ScrollWrapper>
  )
}

export default VerticalMenu
