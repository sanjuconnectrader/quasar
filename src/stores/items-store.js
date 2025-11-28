// src/stores/items-store.js
import { defineStore } from 'pinia';
import { uid } from 'quasar'; // gives unique IDs

export const useItemsStore = defineStore('items', {
  state: () => ({
    items: [],
    search: '',
    sortBy: 'name',
    descending: false,
  }),

  getters: {
    filteredItems(state) {
      let list = [...state.items];

      // search filter
      if (state.search) {
        const term = state.search.toLowerCase();
        list = list.filter(
          (item) =>
            item.name.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term)
        );
      }

      // sorting
      list.sort((a, b) => {
        const x = a[state.sortBy];
        const y = b[state.sortBy];

        if (x === y) return 0;
        if (state.descending) return x < y ? 1 : -1;
        return x > y ? 1 : -1;
      });

      return list;
    },
  },

  actions: {
    loadFromLocalStorage() {
      const raw = localStorage.getItem('items');
      if (raw) {
        this.items = JSON.parse(raw);
      } else {
        // seed data (optional)
        this.items = [
          { id: uid(), name: 'Laptop', category: 'Electronics', price: 800, inStock: true },
          { id: uid(), name: 'Chair', category: 'Furniture', price: 120, inStock: false },
        ];
        this.saveToLocalStorage();
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('items', JSON.stringify(this.items));
    },

    setSearch(value) {
      this.search = value;
    },

    setSort({ sortBy, descending }) {
      this.sortBy = sortBy;
      this.descending = descending;
    },

    createItem(payload) {
      this.items.push({
        id: uid(),
        ...payload,
      });
      this.saveToLocalStorage();
    },

    updateItem(id, payload) {
      const idx = this.items.findIndex((item) => item.id === id);
      if (idx > -1) {
        this.items[idx] = { ...this.items[idx], ...payload };
        this.saveToLocalStorage();
      }
    },

    deleteItem(id) {
      this.items = this.items.filter((item) => item.id !== id);
      this.saveToLocalStorage();
    },
  },
});
