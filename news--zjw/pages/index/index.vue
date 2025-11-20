<template>
	<view class="content">
		<!-- 顶部名字展示区 -->
		<view class="name-header">
			{{title}}
		</view>
		
		<!-- 原有新闻列表 -->
		<view class="uni-list">
			<!-- 关键修复：添加 @tap="openinfo" 绑定点击事件 -->
			<view class="uni-list-cell" hover-class="uni-list-cell-hover" v-for="(item,index) in news" :key="index" @tap="openinfo" :data-newsid="item.post_id">
				<view class="uni-media-list">
					<!-- 补充：修复image标签闭合，避免编译警告 -->
					<image class="uni-media-list-logo" :src="item.author_avatar || '/static/default-avatar.png'" mode="aspectFill" />
					<view class="uni-media-list-body">
						<view class="uni-media-list-text-top">{{item.title}}</view>
						<view class="uni-media-list-text-bottom uni-ellipsis">{{item.created_at}}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				news: [],
				title: '张佳雯'
			};
		},
		onLoad: function() {
			uni.showLoading({
				title:"加载中..."
			})
			uni.request({
				url: 'https://unidemo.dcloud.net.cn/api/news',
				method: 'GET',
				data: {},
				success: res => {
					console.log(res);
					// 补充：兼容接口返回格式（有些时候数据在 res.data.data 里）
					this.news = res.data?.data || res.data || [];
					uni.hideLoading();
				},
				fail: (err) => {
					console.error('新闻加载失败：', err);
					uni.showToast({ title: '加载失败', icon: 'none' });
				},
				complete: () => {}
			})
		},
		methods: {
			openinfo(e) {				
				var newsid=e.currentTarget.dataset.newsid;
				uni.navigateTo({
					url: '../info/info?newsid='+newsid,
					// 补充：添加跳转结果提示，方便排查问题
					success: () => {
						console.log('跳转详情页成功');
					},
					fail: (err) => {
						console.error('跳转详情页失败：', err);
						uni.showToast({ title: '跳转失败', icon: 'none' });
					}
				});
			}
		},
	}
</script>

<style>
.content {
	padding: 10px;
}

.name-header {
	font-size: 22px;
	font-weight: 600;
	text-align: center;
	padding: 15px 0;
	margin-bottom: 10px;
	color: #333;
	border-bottom: 1px solid #f5f5f5;
}

.uni-media-list-logo {
	width: 40px;
	height: 40px;
	border-radius: 50%;
	object-fit: cover; /* 补充：防止图片变形 */
}
.uni-media-list-body {
	flex: 1; /* 补充：让文字区占满剩余空间 */
	margin-left: 15px;
}
.uni-media-list-text-top {
	font-size: 16px;
	font-weight: 500;
	margin-bottom: 5px;
	/* 补充：限制2行显示，避免布局错乱 */
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}
.uni-media-list-text-bottom {
	font-size: 12px;
	color: #999;
}

/* 补充：让列表项横向排列，点击区域更完整 */
.uni-media-list {
	display: flex;
	align-items: center;
}
</style>