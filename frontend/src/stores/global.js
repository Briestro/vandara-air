import { defineStore } from "pinia";
import { reactive } from "vue";
import api from "../api";

function decodeToken(token) {
	try {
		const payload = token.split('.')[1];
		const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
		return decoded;
	} catch (error) {
		return null;
	}
}

export const useGlobalStore = defineStore("global", () => {
	let user = reactive({
		token: localStorage.getItem("token"),
		id: null,
		email: null,
		isAdmin: false,
	});

	async function getUserDetails(token) {
		if (!token) {
			user.token = null;
			user.id = null;
			user.email = null;
			user.isAdmin = false;
			localStorage.removeItem("token");
			return;
		}

		const decoded = decodeToken(token);
		const userId = decoded?.id;

		if (!userId) {
			user.token = null;
			user.id = null;
			user.email = null;
			user.isAdmin = false;
			localStorage.removeItem("token");
			return;
		}

		try {
			let { data } = await api.get(`users/${userId}`);

			Object.assign(user, { ...data, token });
			// Persist token and admin flag for router guards and reloads
			localStorage.setItem("token", token);
			localStorage.setItem("isAdmin", data.isAdmin ? "true" : "false");
			localStorage.setItem("user", JSON.stringify(data));
		} catch (error) {
			user.token = null;
			user.id = null;
			user.email = null;
			user.isAdmin = false;
			localStorage.removeItem("token");
			localStorage.removeItem("isAdmin");
		}
	}

	function logout() {
		user.token = null;
		user.id = null;
		user.email = null;
		user.isAdmin = false;
		localStorage.removeItem("token");
		localStorage.removeItem("isAdmin");
	}

	return {
		user,
		getUserDetails,
		logout,
	};
});
