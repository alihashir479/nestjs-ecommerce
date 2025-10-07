import { Controller, Param, ParseIntPipe, Post, UploadedFiles, UseGuards, UseInterceptors } from "@nestjs/common";
import { FilesInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import path from "path";
import { GalleryService } from "./gallery.service";
import { AuthGuard } from "@/cores/guards/auth.guards";

@Controller()
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}
  @Post('/:productId/upload-gallery')
  @UseGuards(AuthGuard)
  @UseInterceptors(FilesInterceptor('files', 5, {
    storage: diskStorage({
      destination: path.join(__dirname, '..', '..', 'uploads', 'products'),
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now()
        cb(null, uniqueSuffix + '-' + file.originalname)
      }
    })
  }))
  async uploadGallery(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Param('productId', ParseIntPipe) productId: number
  ) {

    await this.galleryService.uploadGallery(productId, files)
    return {
      message: 'Files uploaded',
      data: {}
    }
  }
}