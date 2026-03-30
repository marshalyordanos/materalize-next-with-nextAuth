// MUI Imports
import ProductAddHeader from '@/views/b2b/sales-agents/requests/add/ProductAddHeader'
import ProductImage from '@/views/b2b/sales-agents/requests/add/ProductImage'
import ProductInformation from '@/views/b2b/sales-agents/requests/add/ProductInformation'
import ProductInventory from '@/views/b2b/sales-agents/requests/add/ProductInventory'
import ProductOrganize from '@/views/b2b/sales-agents/requests/add/ProductOrganize'
import ProductPricing from '@/views/b2b/sales-agents/requests/add/ProductPricing'
import ProductVariants from '@/views/b2b/sales-agents/requests/add/ProductVariants'
import Grid from '@mui/material/Grid'

// Component Imports
// import ProductAddHeader from '@views/apps/ecommerce/products/add/ProductAddHeader'
// import ProductInformation from '@views/apps/ecommerce/products/add/ProductInformation'
// import ProductImage from '@views/apps/ecommerce/products/add/ProductImage'
// import ProductVariants from '@views/apps/ecommerce/products/add/ProductVariants'
// import ProductInventory from '@views/apps/ecommerce/products/add/ProductInventory'
// import ProductPricing from '@views/apps/ecommerce/products/add/ProductPricing'
// import ProductOrganize from '@views/apps/ecommerce/products/add/ProductOrganize'

const eCommerceProductsAdd = () => {
  return (
    <Grid container spacing={6}>
      <Grid size={{ xs: 12 }}>
        <ProductAddHeader />
      </Grid>
      <Grid size={{ xs: 12, md: 8 }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12 }}>
            <ProductInformation />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ProductImage />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ProductVariants />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ProductInventory />
          </Grid>
        </Grid>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12 }}>
            <ProductPricing />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ProductOrganize />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default eCommerceProductsAdd
