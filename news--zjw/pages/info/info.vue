<template>
	<view class="content">
		<!-- 标题区域 -->
		<view class="title">{{title}}</view>
		<view class="art-content">
			<rich-text class="richText" :nodes="strings"></rich-text>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return {
				title: '',
				strings :''
			}
		},
		onLoad:function(e){
			console.log(e);
			uni.request({
				url:'https://unidemo.dcloud.net.cn/api/news/36kr/'+e.newsid,
				method:'GET',
				data:{},
				success: res=> {
					console.log(res);
					this.title=res.data.title;
					this.strings=res.data.content;
				},
				fail: ()=>{
					uni.showToast({title: '内容加载失败', icon: 'none'});
				},
				complete: ()=>{}
			});
		}
	}
</script>

<style scoped>
	/* 页面容器样式 */
	.content {
		padding: 20upx 3%; /* 增大内边距，更美观 */
		width: 94%;
	}
	
	/* 标题样式（按需调整） */
	.title {
		line-height: 1.8em; /* 行高，避免文字拥挤 */
		font-weight: 700; /* 加粗 */
		font-size: 40upx; /* 增大字体（推荐28-36upx，当前32upx适中） */
		color: #222; /* 标题颜色（深灰更清晰） */
		margin-bottom: 20upx; /* 标题下方留空 */
	}
	.art-content{line-height:2em}
</style>