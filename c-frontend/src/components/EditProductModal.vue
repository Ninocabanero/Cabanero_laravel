<template>
  <v-dialog :model-value="dialog" @update:model-value="$emit('update:dialog', $event)" max-width="600px">
    <v-card color="#1e1e1e" dark>
      <v-card-title class="text-h5 text-white font-weight-bold">
        <v-icon class="mr-2">mdi-pencil</v-icon>
        Edit Product
      </v-card-title>
      
      <v-card-text>
        <v-form ref="form" v-model="valid">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="editProduct.name"
                label="Product Name"
                variant="outlined"
                :rules="[rules.required]"
                required
                color="primary"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="editProduct.sku"
                label="SKU"
                variant="outlined"
                :rules="[rules.required]"
                required
                color="primary"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12">
              <v-textarea
                v-model="editProduct.description"
                label="Description"
                variant="outlined"
                :rules="[rules.required]"
                required
                color="primary"
                rows="3"
              ></v-textarea>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="editProduct.price"
                label="Price (₱)"
                variant="outlined"
                type="number"
                :rules="[rules.required, rules.price]"
                required
                color="primary"
                prepend-inner-icon="mdi-currency-php"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="editProduct.quantity"
                label="Quantity"
                variant="outlined"
                type="number"
                :rules="[rules.required, rules.quantity]"
                required
                color="primary"
                prepend-inner-icon="mdi-package-variant"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-select
                v-model="editProduct.category"
                label="Category"
                variant="outlined"
                :items="categories"
                :rules="[rules.required]"
                required
                color="primary"
                prepend-inner-icon="mdi-tag"
              ></v-select>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-switch
                v-model="editProduct.is_active"
                label="Active Status"
                color="success"
                hide-details
                class="mt-4"
              ></v-switch>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      
      <v-card-actions class="pa-6">
        <v-spacer></v-spacer>
        <v-btn 
          color="grey-darken-1" 
          variant="text" 
          @click="closeModal"
        >
          Cancel
        </v-btn>
        <v-btn 
          color="primary" 
          variant="flat"
          :loading="loading"
          :disabled="!valid"
          @click="updateProduct"
        >
          <v-icon class="mr-2">mdi-content-save</v-icon>
          Update Product
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';

const props = defineProps({
  dialog: {
    type: Boolean,
    default: false
  },
  product: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['update:dialog', 'product-updated']);

const form = ref(null);
const valid = ref(false);
const loading = ref(false);

const categories = ['Hoodie', 'Shirt', 'Pants', 'Shoes', 'Accessories', 'Other'];

const editProduct = reactive({
  id: null,
  name: '',
  description: '',
  price: null,
  quantity: null,
  category: '',
  sku: '',
  is_active: true
});

const rules = {
  required: v => !!v || 'This field is required',
  price: v => v > 0 || 'Price must be greater than 0',
  quantity: v => v >= 0 || 'Quantity must be 0 or greater'
};

// Watch for changes in the product prop and populate the form
watch(() => props.product, (newProduct) => {
  if (newProduct) {
    editProduct.id = newProduct.id;
    editProduct.name = newProduct.name;
    editProduct.description = newProduct.description;
    editProduct.price = newProduct.price;
    editProduct.quantity = newProduct.quantity;
    editProduct.category = newProduct.category;
    editProduct.sku = newProduct.sku;
    editProduct.is_active = newProduct.is_active;
  }
}, { immediate: true });

const closeModal = () => {
  emit('update:dialog', false);
  resetForm();
};

const resetForm = () => {
  editProduct.id = null;
  editProduct.name = '';
  editProduct.description = '';
  editProduct.price = null;
  editProduct.quantity = null;
  editProduct.category = '';
  editProduct.sku = '';
  editProduct.is_active = true;
  
  if (form.value) {
    form.value.reset();
  }
};

const updateProduct = async () => {
  if (!form.value.validate()) return;
  
  loading.value = true;
  
  try {
    // Emit the updated product to parent (parent will handle API call)
    emit('product-updated', editProduct);
    
    // Close modal and reset form
    closeModal();
    
  } catch (error) {
    console.error('Error updating product:', error);
    alert('Error updating product. Please try again.');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.v-card {
  border: 1px solid #333;
}

.v-text-field, .v-textarea, .v-select {
  margin-bottom: 8px;
}
</style>
