import Article from "../models/Article.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const listArticles = asyncHandler(async (req,res)=>{
  const {q} = req.query;
  const filter = q ? {title: {$regex: q, $options: "i"}} : {};
  const data = await Article.find(filter).sort({createdAt: -1});
  res.json(data);
})

export const getArticle = asyncHandler(async(req,res)=>{
  const doc = await Article.findById(req.params.id);
  if(!doc) return res.status(404).json({message: "Article not found"});
  res.status(201).json(doc);
})

export const createArticle = asyncHandler(async(req,res)=>{
  const doc = await Article.create(req.body);
  res.status(201).json(doc);
})

export const updateArticle = asyncHandler(async(req,res)=>{
  const doc = await Article.findByIdAndUpdate(req.params.id, req.body, {new: true});
  if(!doc) return res.status(404).json({message: "Article not found"});
  res.json(doc);
})

export const deleteArticle = asyncHandler(async(req,res)=>{
  const doc = await Article.findByIdAndDelete(req.params.id);
  if(!doc) return res.status(404).json({message: "Article not found"});
  res.json({ok: true});
})